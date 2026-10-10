import * as React from "react"

type UseControllableStateParams<T> = {
  /** Controlled value. When defined, the component is controlled. */
  value?: T
  /** Initial value when uncontrolled. */
  defaultValue: T
  /** Called with the next value, in both controlled and uncontrolled mode. */
  onChange?: (next: T) => void
}

/** One state hook for the `value` / `defaultValue` / `onValueChange` pattern, so every component handles controlled and uncontrolled the same way. */
export function useControllableState<T>({ value, defaultValue, onChange }: UseControllableStateParams<T>) {
  const [internal, setInternal] = React.useState(defaultValue)
  const isControlled = value !== undefined
  const current = isControlled ? value : internal

  const setValue = React.useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next)
      if (!Object.is(next, current)) onChange?.(next)
    },
    [current, isControlled, onChange]
  )

  return [current, setValue] as const
}
