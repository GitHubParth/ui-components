import type { FieldProps } from './fieldStyles'

/**
 * Separates the shared label/message/wrapper props from the ones that belong on the control,
 * and produces the ARIA attributes that tie the two together.
 */
export function splitFieldProps<P extends FieldProps>(props: P, id: string) {
  const {
    label, hideLabel, labelAddon, helperText, error, required, disabled,
    containerClassName, labelClassName, helperClassName, errorClassName, containerProps,
    ...control
  } = props
  const hasMessage = Boolean(helperText || (error && error !== true))
  const own = control as { 'aria-describedby'?: string }
  const describedBy = [own['aria-describedby'], hasMessage && `${id}-message`].filter(Boolean).join(' ')

  return {
    field: {
      id, label, hideLabel, labelAddon, helperText, error, required, disabled,
      containerClassName, labelClassName, helperClassName, errorClassName, containerProps,
    },
    aria: {
      'aria-invalid': error ? true : undefined,
      'aria-describedby': describedBy || undefined,
    },
    control,
  }
}
