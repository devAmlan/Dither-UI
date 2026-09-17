export function DocsHome() {
  return (
    <>
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-muted-foreground">AI Agents</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          Animated components for AI agent UIs
        </h1>
        <p className="mt-2 text-muted-foreground">
          Build chat, tool-call, and reasoning interfaces with components that are
          ready to own, not rebuilt from scratch.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border bg-card p-4">
          <p className="font-medium">Prompt Input</p>
          <p className="mt-1 text-sm text-muted-foreground">
            An auto-resizing input with attachments and submit states.
          </p>
        </div>
        <div className="rounded-xl border bg-card p-4">
          <p className="font-medium">Message</p>
          <p className="mt-1 text-sm text-muted-foreground">
            A message bubble with streaming text and markdown support.
          </p>
        </div>
      </div>
    </>
  )
}
