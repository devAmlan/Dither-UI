export const DevicePathname = "/device"

/** Device user codes are short and URL-safe (letters and digits, dashes tolerated). Anything else is dropped rather than echoed back. */
const UserCodePattern = /^[A-Za-z0-9-]{1,32}$/

/** Pure: the `?user_code=` search param, or nothing when it is missing or malformed. */
export function parseDeviceSearch(search: Record<string, unknown>): { user_code?: string } {
  const code = search.user_code
  return typeof code === "string" && UserCodePattern.test(code.trim()) ? { user_code: code.trim() } : {}
}

/** Pure: a same-site path back to the approval page, keeping the code through a sign-in. */
export const buildDevicePath = (userCode?: string) => (userCode ? `${DevicePathname}?user_code=${encodeURIComponent(userCode)}` : DevicePathname)

/** Pure: the code as Better Auth stores it, without the dash people add when reading it aloud. */
export const normalizeUserCode = (input: string) => input.replace(/-/g, "").trim().toUpperCase()
