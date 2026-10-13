import type * as React from "react"
import { Link } from "@tanstack/react-router"
import { motion } from "motion/react"

import { Bezel } from "@/components/bezel"
import { GuidePager } from "@/components/guide-pager"
import { CodeBlock } from "@/components/code-block"
import { PackageManagerCommand } from "@/components/package-manager-command"
import { AllComponentsFree } from "@/lib/access-tiers"
import { ApiKeyEnv, registryConfig } from "@/lib/registry-snippets"
import { PreLaunch } from "@/lib/launch-flags"
import { RegistryNamespace, RegistryPath, SiteUrl } from "@/lib/site-links"

const ShadcnInit = "shadcn@latest init"
const ShadcnAdd = "shadcn@latest add"
const ShadcnDocsUrl = "https://ui.shadcn.com/docs/installation"
const envFile = `${ApiKeyEnv}=ditherui_xxxxxxxx`
const exampleItem = "switch"
const installTarget = `${RegistryNamespace}/${exampleItem}`
const urlTarget = `${SiteUrl}${RegistryPath}/${exampleItem}.json`
const usageCode = `import { Switch } from "@/components/ditherui/motion-switch"

export function Example() {
  return <Switch defaultChecked />
}`

// API keys only matter once there are premium items. See LAUNCH-LOG.md.
const KeysEnabled = !PreLaunch && !AllComponentsFree

// Entries marked `needsKey` are hidden while there are no API keys.
const allProblems: ReadonlyArray<{ error: string; fix: string; needsKey?: true }> = [
  { error: "401 Unauthorized", fix: `The item is premium. Create an API key on your profile page and set ${ApiKeyEnv} before running the command. Free items never need it.`, needsKey: true },
  { error: `Unknown registry "${RegistryNamespace}"`, fix: "The registries entry is missing from components.json, or it is not valid JSON." },
  { error: "404 Not found", fix: "The item name is wrong. Copy the command from the component's page, or browse the names in the registry index." },
  { error: "Missing environment variable", fix: `The CLI could not see ${ApiKeyEnv}. Export it in your shell or put it in .env.local in the project root.`, needsKey: true },
]
const problems = !KeysEnabled ? allProblems.filter((problem) => !problem.needsKey) : allProblems

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 280, damping: 26 } },
} as const

function BezelCode({ code, lang, filename }: { code: string; lang: string; filename?: string }) {
  return (
    <Bezel>
      <CodeBlock code={code} lang={lang} filename={filename} className="bezel-surface" />
    </Bezel>
  )
}

function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <motion.section variants={item} className="space-y-3">
      <h2 className="flex items-center gap-2.5 text-lg font-semibold">
        <span className="bezel-chip flex size-6 items-center justify-center rounded-full! text-xs tabular-nums">{number}</span>
        {title}
      </h2>
      {children}
    </motion.section>
  )
}

/** Docs page for getting DitherUI into a project: registering the registry with the shadcn CLI and installing items. */
export function InstallationPage() {
  const installStep = KeysEnabled ? 4 : 3
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-10">
      <motion.div variants={item}>
        <p className="text-sm font-medium text-chart-1">Guides</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Installation</h1>
        <p className="mt-2 text-muted-foreground">
          DitherUI is a standard shadcn registry. Register it once in <code>components.json</code>, then every component and block installs with one command,
          source files and dependencies included.
        </p>
      </motion.div>

      <Step number={1} title="Set up shadcn/ui">
        <p className="text-sm text-muted-foreground">
          You need a React project (Next.js, Vite, TanStack Start or similar) with Tailwind CSS and shadcn/ui. Skip this if you already have a <code>components.json</code>. See the{" "}
          <a href={ShadcnDocsUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">shadcn/ui installation guide</a> for framework-specific setup.
        </p>
        <PackageManagerCommand args={ShadcnInit} />
      </Step>

      <Step number={2} title="Register DitherUI">
        <p className="text-sm text-muted-foreground">
          Add the <code>{RegistryNamespace}</code> namespace to <code>components.json</code>. The CLI replaces <code>{"{name}"}</code> with the item you ask for{KeysEnabled ? " and sends your key as a header" : ""}.
        </p>
        <BezelCode code={registryConfig} lang="json" filename="components.json" />
      </Step>

      {/* No API keys while everything is free or pre-launch. See LAUNCH-LOG.md. */}
      {KeysEnabled && (
        <Step number={3} title="Add your API key">
          <p className="text-sm text-muted-foreground">
            Free items install without one. For All-Access items, create a key on your <Link to="/profile" className="underline underline-offset-4">profile page</Link> and make it available to the CLI as <code>{ApiKeyEnv}</code>.
          </p>
          <BezelCode code={envFile} lang="bash" filename=".env.local" />
        </Step>
      )}

      <Step number={installStep} title="Install a component">
        <p className="text-sm text-muted-foreground">
          Every docs page shows its own command. The CLI copies the source into <code>components/ditherui</code> and installs its dependencies, so you own and can edit the files. Pick your package manager; the choice is remembered across the site.
        </p>
        <PackageManagerCommand args={ShadcnAdd} target={installTarget} />
        <p className="text-sm text-muted-foreground">
          Free items also install straight from their URL, with no registration at all.
        </p>
        <PackageManagerCommand args={ShadcnAdd} target={urlTarget} />
      </Step>

      <Step number={installStep + 1} title="Use it">
        <p className="text-sm text-muted-foreground">
          Import it from where the CLI put it. Prefer not to use the CLI? Open any component page and pick <strong>Manual</strong> to copy the source, then install the packages it imports (usually <code>motion</code> and <code>radix-ui</code>) yourself.
        </p>
        <BezelCode code={usageCode} lang="tsx" />
      </Step>

      <motion.section variants={item} className="space-y-3">
        <h2 className="text-lg font-semibold">Troubleshooting</h2>
        <ul className="grid gap-2">
          {problems.map(({ error, fix }) => (
            <li key={error}>
              <Bezel>
                <div className="bezel-surface p-3 text-sm">
                  <code className="font-medium">{error}</code>
                  <p className="mt-1 text-muted-foreground">{fix}</p>
                </div>
              </Bezel>
            </li>
          ))}
        </ul>
      </motion.section>
      <motion.div variants={item}>
        <GuidePager current="/docs/installation" />
      </motion.div>
    </motion.div>
  )
}
