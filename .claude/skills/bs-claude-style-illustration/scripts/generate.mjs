#!/usr/bin/env node

import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, extname, resolve } from 'node:path';

const TEXT_ENDPOINT = 'openai/gpt-image-2';
const EDIT_ENDPOINT = 'openai/gpt-image-2/edit';
const ALLOWED_ENDPOINTS = new Set([TEXT_ENDPOINT, EDIT_ENDPOINT]);
const ALLOWED_SIZES = new Set([
  'landscape_16_9',
  'portrait_16_9',
  'landscape_4_3',
  'portrait_4_3',
  'square_hd',
  'square',
]);
const ALLOWED_QUALITY = new Set(['auto', 'low', 'medium', 'high']);

function usage() {
  return `Usage:
  node scripts/generate.mjs \\
    --prompt-file /absolute/path/prompt.txt \\
    --output /absolute/path/artwork.webp \\
    --task /absolute/path/artwork.fal-task.json \\
    [--references /absolute/path/ref-1.png,/absolute/path/ref-2.png] \\
    [--size landscape_16_9] [--quality high]

Resume the same task by running the same command again. The script never
submits a replacement while the task record exists.
`;
}

function parseArgs(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (token === '--help' || token === '-h') {
      options.help = true;
      continue;
    }
    if (!token.startsWith('--')) throw new Error(`Unexpected argument: ${token}`);
    const value = argv[index + 1];
    if (!value || value.startsWith('--')) {
      throw new Error(`Missing value for ${token}`);
    }
    options[token.slice(2)] = value;
    index += 1;
  }
  return options;
}

function requireOption(options, name) {
  const value = options[name];
  if (!value) throw new Error(`Missing required option --${name}.`);
  return value;
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function writeJsonAtomic(path, value) {
  mkdirSync(dirname(path), { recursive: true });
  const temporaryPath = `${path}.${process.pid}.tmp`;
  writeFileSync(temporaryPath, `${JSON.stringify(value, null, 2)}\n`, {
    encoding: 'utf8',
    mode: 0o600,
  });
  renameSync(temporaryPath, path);
}

function parseJson(text, label) {
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`${label} did not return valid JSON.`);
  }
}

function errorSummary(text) {
  return text.replace(/\s+/g, ' ').trim().slice(0, 800);
}

async function fetchJson(url, options, label) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (error) {
    throw new Error(`${label} request failed without retry: ${error.message}`);
  }
  const text = await response.text();
  if (!response.ok) {
    throw new Error(
      `${label} failed with HTTP ${response.status}; no retry was submitted. ${errorSummary(text)}`
    );
  }
  return parseJson(text, label);
}

function requireFalKey() {
  const key = process.env.FAL_KEY;
  if (!key) {
    throw new Error('FAL_KEY is not set. Set it in the environment; never paste it into a prompt or task file.');
  }
  return key;
}

function authHeaders(key, extra = {}) {
  return {
    Authorization: `Key ${key}`,
    ...extra,
  };
}

function validateQueueUrl(url, label) {
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:' || parsed.hostname !== 'queue.fal.run') {
    throw new Error(`${label} must be an HTTPS queue.fal.run URL.`);
  }
  return parsed.toString();
}

function loadState(taskPath) {
  const state = parseJson(readFileSync(taskPath, 'utf8'), 'Task record');
  if (state.schemaVersion !== 1 || !ALLOWED_ENDPOINTS.has(state.endpoint)) {
    throw new Error('Task record schema or endpoint does not match this Skill.');
  }
  if (!state.requestId || !state.statusUrl || !state.responseUrl) {
    throw new Error('Task record is missing its FAL request identifiers.');
  }
  state.statusUrl = validateQueueUrl(state.statusUrl, 'statusUrl');
  state.responseUrl = validateQueueUrl(state.responseUrl, 'responseUrl');
  return state;
}

function assertSameInputs(state, options) {
  if (options.output && resolve(options.output) !== state.outputPath) {
    throw new Error('The requested output path differs from the persisted task record.');
  }
  if (options['prompt-file']) {
    const prompt = readFileSync(resolve(options['prompt-file']), 'utf8').trim();
    if (sha256(prompt) !== state.promptSha256) {
      throw new Error('The prompt differs from the persisted task. Use a new task path only after explicit approval for another paid request.');
    }
  }
  if (options.size && options.size !== state.input.image_size) {
    throw new Error('The requested size differs from the persisted task record.');
  }
  if (options.quality && options.quality !== state.input.quality) {
    throw new Error('The requested quality differs from the persisted task record.');
  }
  if (options.references) {
    const references = parseReferences(options.references);
    if (
      state.endpoint !== EDIT_ENDPOINT ||
      JSON.stringify(state.referenceSha256) !==
        JSON.stringify(references.map((reference) => reference.sha256))
    ) {
      throw new Error('The reference images differ from the persisted task record.');
    }
  }
}

function parseReferences(value) {
  if (!value) return [];
  const paths = value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  if (paths.length < 2 || paths.length > 4) {
    throw new Error('--references must contain 2 to 4 comma-separated image paths.');
  }
  return paths.map((path) => readImageAsDataUri(resolve(path)));
}

function readImageAsDataUri(path) {
  const extension = extname(path).toLowerCase();
  const mimeByExtension = {
    '.jpeg': 'image/jpeg',
    '.jpg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
  };
  const mime = mimeByExtension[extension];
  if (!mime) {
    throw new Error('Reference image must be PNG, JPEG, or WebP.');
  }
  const size = statSync(path).size;
  if (size < 1 || size > 20 * 1024 * 1024) {
    throw new Error('Reference image must be between 1 byte and 20 MB.');
  }
  const bytes = readFileSync(path);
  const isPng =
    bytes.length >= 8 &&
    bytes.subarray(0, 8).equals(
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
    );
  const isJpeg =
    bytes.length >= 3 &&
    bytes[0] === 0xff &&
    bytes[1] === 0xd8 &&
    bytes[2] === 0xff;
  const isWebp =
    bytes.length >= 12 &&
    bytes.subarray(0, 4).toString('ascii') === 'RIFF' &&
    bytes.subarray(8, 12).toString('ascii') === 'WEBP';
  if (
    (mime === 'image/png' && !isPng) ||
    (mime === 'image/jpeg' && !isJpeg) ||
    (mime === 'image/webp' && !isWebp)
  ) {
    throw new Error('Reference image contents do not match its file extension.');
  }
  return {
    path,
    sha256: createHash('sha256').update(bytes).digest('hex'),
    dataUri: `data:${mime};base64,${bytes.toString('base64')}`,
  };
}

async function submitTask(options, taskPath, key) {
  const promptPath = resolve(requireOption(options, 'prompt-file'));
  const outputPath = resolve(requireOption(options, 'output'));
  if (outputPath === taskPath) {
    throw new Error('Output and task record paths must be different.');
  }
  const prompt = readFileSync(promptPath, 'utf8').trim();
  if (!prompt) throw new Error('Prompt file is empty.');
  if (existsSync(outputPath)) {
    throw new Error(`Refusing to overwrite existing output: ${outputPath}`);
  }

  const imageSize = options.size ?? 'landscape_16_9';
  const quality = options.quality ?? 'high';
  if (!ALLOWED_SIZES.has(imageSize)) {
    throw new Error(`Unsupported --size value: ${imageSize}`);
  }
  if (!ALLOWED_QUALITY.has(quality)) {
    throw new Error(`Unsupported --quality value: ${quality}`);
  }

  const input = {
    prompt,
    image_size: imageSize,
    quality,
    num_images: 1,
    output_format: 'webp',
    sync_mode: false,
  };
  const references = parseReferences(options.references);
  const endpoint = references.length > 0 ? EDIT_ENDPOINT : TEXT_ENDPOINT;
  if (references.length > 0) {
    input.image_urls = references.map((reference) => reference.dataUri);
  }
  const submitted = await fetchJson(
    `https://queue.fal.run/${endpoint}`,
    {
      method: 'POST',
      headers: authHeaders(key, {
        'Content-Type': 'application/json',
        'X-Fal-No-Retry': '1',
        'x-app-fal-disable-fallback': '1',
      }),
      body: JSON.stringify(input),
    },
    'FAL submission'
  );

  if (!submitted.request_id || !submitted.status_url || !submitted.response_url) {
    throw new Error('FAL submission did not return a complete queue task record.');
  }

  const now = new Date().toISOString();
  const state = {
    schemaVersion: 1,
    endpoint,
    requestId: submitted.request_id,
    statusUrl: validateQueueUrl(submitted.status_url, 'status_url'),
    responseUrl: validateQueueUrl(submitted.response_url, 'response_url'),
    outputPath,
    promptSha256: sha256(prompt),
    input: {
      image_size: imageSize,
      quality,
      num_images: 1,
      output_format: 'webp',
      sync_mode: false,
      reference_count: references.length,
    },
    status: 'SUBMITTED',
    createdAt: now,
    updatedAt: now,
  };
  if (references.length > 0) {
    state.referencePaths = references.map((reference) => reference.path);
    state.referenceSha256 = references.map((reference) => reference.sha256);
  }
  writeJsonAtomic(taskPath, state);
  process.stdout.write(`Saved FAL request ${state.requestId} to ${taskPath}.\n`);
  return state;
}

function findImages(payload) {
  const candidates = [
    payload?.images,
    payload?.data?.images,
    payload?.payload?.images,
  ];
  return candidates.find((value) => Array.isArray(value)) ?? [];
}

async function downloadResult(state, taskPath) {
  if (state.status === 'COMPLETED' && existsSync(state.outputPath)) {
    process.stdout.write(`Output already exists: ${state.outputPath}\n`);
    return;
  }

  const key = requireFalKey();
  const result = await fetchJson(
    state.responseUrl,
    { headers: authHeaders(key) },
    'FAL result'
  );
  const image = findImages(result)[0];
  if (!image?.url) throw new Error('FAL result does not contain an image URL.');
  const mediaUrl = new URL(image.url);
  if (mediaUrl.protocol !== 'https:') {
    throw new Error('FAL media URL must use HTTPS.');
  }
  if (existsSync(state.outputPath)) {
    throw new Error(`Refusing to overwrite existing output: ${state.outputPath}`);
  }

  let response;
  try {
    response = await fetch(mediaUrl);
  } catch (error) {
    throw new Error(`Media download failed without retry: ${error.message}`);
  }
  if (!response.ok) {
    throw new Error(`Media download failed with HTTP ${response.status}; rerun to resume the same task.`);
  }
  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.startsWith('image/')) {
    throw new Error(`Unexpected media content type: ${contentType || 'missing'}`);
  }

  const bytes = Buffer.from(await response.arrayBuffer());
  mkdirSync(dirname(state.outputPath), { recursive: true });
  const temporaryPath = `${state.outputPath}.${process.pid}.tmp`;
  writeFileSync(temporaryPath, bytes);
  renameSync(temporaryPath, state.outputPath);

  state.status = 'COMPLETED';
  state.resultUrl = mediaUrl.toString();
  state.resultBytes = bytes.length;
  state.updatedAt = new Date().toISOString();
  writeJsonAtomic(taskPath, state);
  process.stdout.write(`Saved image to ${state.outputPath}.\n`);
}

async function pollTask(state, taskPath, key, options) {
  const pollSeconds = Number(options['poll-seconds'] ?? 4);
  const maxWaitSeconds = Number(options['max-wait-seconds'] ?? 600);
  if (!Number.isFinite(pollSeconds) || pollSeconds < 1 || pollSeconds > 60) {
    throw new Error('--poll-seconds must be between 1 and 60.');
  }
  if (!Number.isFinite(maxWaitSeconds) || maxWaitSeconds < 1 || maxWaitSeconds > 3600) {
    throw new Error('--max-wait-seconds must be between 1 and 3600.');
  }

  const deadline = Date.now() + maxWaitSeconds * 1000;
  while (true) {
    const status = await fetchJson(
      state.statusUrl,
      { headers: authHeaders(key) },
      'FAL status'
    );
    state.status = status.status ?? 'UNKNOWN';
    state.updatedAt = new Date().toISOString();
    writeJsonAtomic(taskPath, state);

    if (state.status === 'COMPLETED') {
      await downloadResult(state, taskPath);
      return;
    }
    if (['FAILED', 'CANCELLED'].includes(state.status)) {
      throw new Error(
        `FAL task ended as ${state.status}. The task record is preserved. Do not submit a replacement without explicit approval.`
      );
    }
    if (Date.now() >= deadline) {
      throw new Error(
        `Polling stopped after ${maxWaitSeconds} seconds. Rerun the same command to resume request ${state.requestId}; no replacement was submitted.`
      );
    }
    process.stdout.write(`FAL request ${state.requestId}: ${state.status}.\n`);
    await new Promise((resolveWait) => setTimeout(resolveWait, pollSeconds * 1000));
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    process.stdout.write(usage());
    return;
  }
  const taskPath = resolve(requireOption(options, 'task'));
  const key = requireFalKey();
  let state;
  if (existsSync(taskPath)) {
    state = loadState(taskPath);
    assertSameInputs(state, options);
  } else {
    state = await submitTask(options, taskPath, key);
  }
  await pollTask(state, taskPath, key, options);
}

main().catch((error) => {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
});
