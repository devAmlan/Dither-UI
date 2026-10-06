const C = Math.cos(Math.PI / 6)
const S = Math.sin(Math.PI / 6)

type Vec3 = readonly [number, number, number]

// Isometric projection with the 3D origin landing at (ox, oy) in the viewBox.
// +x runs down-right, +y runs down-left, +z is up.
export function makeIso(ox: number, oy: number) {
  const point = (x: number, y: number, z: number) => [(x - y) * C + ox, (x + y) * S - z + oy] as const
  const dir = (x: number, y: number, z: number) => [(x - y) * C, (x + y) * S - z] as const
  // Anything drawn inside a <g> with this transform lies flat on the plane.
  const plane = (o: Vec3, u: Vec3, v: Vec3) => {
    const [px, py] = point(...o)
    const [ux, uy] = dir(...u)
    const [vx, vy] = dir(...v)
    return `matrix(${ux} ${uy} ${vx} ${vy} ${px} ${py})`
  }
  return {
    top: (x: number, y: number, z: number) => plane([x, y, z], [1, 0, 0], [0, 1, 0]),
    // y = const face; pass its top-left corner
    front: (x: number, y: number, z: number) => plane([x, y, z], [1, 0, 0], [0, 0, -1]),
    // x = const face; pass its top-left corner
    side: (x: number, y: number, z: number) => plane([x, y, z], [0, -1, 0], [0, 0, -1]),
  }
}

export type Iso = ReturnType<typeof makeIso>

// CSS translate that moves an element by (x, y, z) 3D units on screen.
export function shift(x: number, y: number, z: number) {
  return `translate(${(x - y) * C}px, ${(x + y) * S - z}px)`
}
