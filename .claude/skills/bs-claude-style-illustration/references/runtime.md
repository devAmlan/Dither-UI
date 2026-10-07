# FAL runtime

Use this runtime after the final prompt and two to four style references are
selected. It sends one image request through the FAL queue, records the request
ID, disables provider retries and model fallback, and resumes the same request
when the command is run again.

## Requirements

- Node.js 20 or newer.
- A server-side `FAL_KEY` environment variable.
- Python 3 with Pillow for the deterministic palette-normalization scripts.

Never paste the credential into a prompt, command argument, task record, report,
or chat. Do not run the generator in browser code.

## Submit or resume

Save the approved prompt outside the installed Skill directory. Select two to
four files from `references/style-references/`, then run:

```bash
node /absolute/path/to/bs-claude-style-illustration/scripts/generate.mjs \
  --prompt-file /absolute/path/to/prompt.txt \
  --references /absolute/path/to/bs-claude-style-illustration/references/style-references/ref-02-slider-hand.png,/absolute/path/to/bs-claude-style-illustration/references/style-references/ref-04-hands-paper.png \
  --output /absolute/path/to/raw-artwork.webp \
  --task /absolute/path/to/artwork.fal-task.json \
  --size landscape_16_9 \
  --quality high
```

Use the identical command to resume an interrupted request. The task record
binds the prompt, output path, size, quality, and reference hashes to the saved
FAL request. A different concept or reference set needs a different task path
and explicit approval for a new paid generation.

Supported size presets are `square_hd`, `square`, `portrait_4_3`,
`landscape_4_3`, `portrait_16_9`, and `landscape_16_9`.

The runtime uses `openai/gpt-image-2/edit` when references are supplied and
`openai/gpt-image-2` for a text-only request. It always requests one WebP image
with `sync_mode` disabled so the queue request remains resumable.

## Normalize and validate

Keep the raw generation. Produce the strict flat-palette deliverable separately:

```bash
python3 /absolute/path/to/bs-claude-style-illustration/scripts/flatten_style.py \
  /absolute/path/to/raw-artwork.webp \
  /absolute/path/to/final-artwork.webp \
  --background '#7497B5' \
  --ratio 16:9

python3 /absolute/path/to/bs-claude-style-illustration/scripts/check_output.py \
  /absolute/path/to/final-artwork.webp \
  --ratio 16:9
```

## Failure boundary

- Never delete or replace a task record to hide a failure.
- Never submit a replacement task automatically.
- Resume a timeout or download interruption with the same command and task path.
- If FAL accepted the request but no request ID was captured, inspect provider
  history manually before authorizing another paid request.
- Return the saved image path, task record path, request ID, exact prompt, and
  visual QA result without exposing the credential or full provider response.

The endpoint and queue behavior were checked against FAL's official GPT Image 2,
authentication, queue, common-parameter, retry, CDN, and retention documentation
on 2026-08-24.
