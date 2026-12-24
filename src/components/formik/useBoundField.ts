import { useRef } from 'react'
import { useField } from 'formik'
import type { ReactNode } from 'react'

/** Connects a value-based control (`value` + `onChange(value)`) to a Formik field. */
export function useBoundField<V>(name: string, ownError: ReactNode) {
  const [field, meta, helpers] = useField<V>(name)
  const changed = useRef(false)

  return {
    value: field.value,
    error: meta.touched && meta.error ? meta.error : ownError,
    set: (value: V) => {
      changed.current = true
      helpers.setValue(value)
      // `false`: setValue already validates. Validating again here would run against the
      // previous value and flash a stale error.
      helpers.setTouched(true, false)
    },
    /** Marks the field touched when a menu closes, so "required" shows after opening and leaving. */
    settle: (open: boolean) => {
      if (open) changed.current = false
      else helpers.setTouched(true, !changed.current)
    },
  }
}
