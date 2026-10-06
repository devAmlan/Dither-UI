import { IsoKitchenTimer } from "@/components/iso-kitchen-timer"
import { IsoWallSwitch } from "@/components/iso-wall-switch"

export function IsometricIllustrationsPage() {
  return (
    <div className="mx-auto flex min-h-svh max-w-5xl flex-col gap-6 p-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight">Isometric Illustrations</h1>
        <p className="text-muted-foreground">Interactive isometric line-art figures. Press the parts.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <IsoKitchenTimer />
        <IsoWallSwitch />
      </div>
    </div>
  )
}
