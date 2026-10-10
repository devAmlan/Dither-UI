import * as React from "react"

type UseControllableStateParams<T> = {
  /** Controlled value. When defined, the component is controlled. */
  value?: T
  /** Initial value when uncontrolled. */
  defaultValue: T
  /** Called with the next value, in both controlled and uncontrolled mode. */
  onChange?: (next: T) => void
}

function isUpdater<T>(next: T | ((prev: T) => T)): next is (prev: T) => T {
  return typeof next === "function"
}

/**
 * One state hook for the `value` / `defaultValue` / `onValueChange` pattern, so every component handles controlled and uncontrolled the same way.
 * The returned setter keeps the same identity across renders, so it is safe in effect dependency lists. `T` must not itself be a function type.
 */
export function useControllableState<T>({ value, defaultValue, onChange }: UseControllableStateParams<T>) {
  const [internal, setInternal] = React.useState(defaultValue)
  const isControlled = value !== undefined
  const current = isControlled ? value : internal

  const latest = React.useRef({ current, isControlled, onChange })
  React.useEffect(() => {
    latest.current = { current, isControlled, onChange }
  })

  const setValue = React.useCallback((next: T | ((prev: T) => T)) => {
    const { current: prev, isControlled: controlled, onChange: notify } = latest.current
    const resolved = isUpdater(next) ? next(prev) : next
    if (!controlled) setInternal(resolved)
    if (!Object.is(resolved, prev)) notify?.(resolved)
  }, [])

  return [current, setValue] as const
}
