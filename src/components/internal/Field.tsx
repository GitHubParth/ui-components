import type React from 'react'
import { CircleAlert } from 'lucide-react'
import { cn } from './cn'
import type { FieldProps } from './fieldStyles'

export function RequiredMark() {
  return (
    <span aria-hidden="true" className="ml-0.5 text-ui-danger">
      *
    </span>
  )
}

/** Error text, or helper text when there is no error. `aria-describedby` should point at `id`. */
export function FieldMessage({
  id,
  helperText,
  error,
  helperClassName,
  errorClassName,
}: Pick<FieldProps, 'helperText' | 'error' | 'helperClassName' | 'errorClassName'> & { id: string }) {
  if (error && error !== true) {
    return (
      <div
        id={id}
        role="alert"
        className={cn(
          'flex animate-ui-message items-start gap-1.5 text-[13px] leading-5 text-ui-danger-ink',
          errorClassName
        )}
      >
        <CircleAlert aria-hidden="true" className="mt-0.75 size-3.5 shrink-0" />
        <span>{error}</span>
      </div>
    )
  }
  if (helperText) {
    return (
      <div id={id} className={cn('text-[13px] leading-5 text-ui-ink-3', helperClassName)}>
        {helperText}
      </div>
    )
  }
  return null
}

/** Label + control + message layout used by every box-shaped input. */
export function Field({
  id,
  labelFor,
  label,
  hideLabel,
  labelAddon,
  helperText,
  error,
  required,
  disabled,
  containerClassName,
  labelClassName,
  helperClassName,
  errorClassName,
  containerProps,
  children,
}: FieldProps & { id: string; labelFor?: string; children: React.ReactNode }) {
  return (
    <div
      {...containerProps}
      className={cn('flex w-full min-w-0 flex-col gap-1.5 text-left', containerProps?.className, containerClassName)}
    >
      {(label || labelAddon) && (
        <div className={cn('flex items-baseline justify-between gap-3', hideLabel && !labelAddon && 'sr-only')}>
          <label
            id={`${id}-label`}
            htmlFor={labelFor ?? id}
            className={cn(
              'text-sm font-medium text-ui-ink select-none',
              disabled && 'text-ui-ink-3',
              hideLabel && 'sr-only',
              labelClassName
            )}
          >
            {label}
            {required && <RequiredMark />}
          </label>
          {labelAddon && <div className="text-[13px] text-ui-ink-3">{labelAddon}</div>}
        </div>
      )}
      {children}
      <FieldMessage
        id={`${id}-message`}
        helperText={helperText}
        error={error}
        helperClassName={helperClassName}
        errorClassName={errorClassName}
      />
    </div>
  )
}
