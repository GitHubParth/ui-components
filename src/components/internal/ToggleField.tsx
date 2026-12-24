import type React from 'react'
import { cn } from './cn'
import { FieldMessage, RequiredMark } from './Field'
import type { FieldProps, FieldSize } from './fieldStyles'

export interface ToggleProps extends Omit<FieldProps, 'labelAddon'> {
  /** Secondary line under the label. */
  description?: React.ReactNode
  size?: FieldSize
  /** `card` wraps the control in a selectable, bordered surface. */
  variant?: 'default' | 'card'
  labelPosition?: 'left' | 'right'
}

const TEXT: Record<FieldSize, string> = { sm: 'text-[13px]', md: 'text-sm', lg: 'text-base' }

/** Label, description and message layout shared by Checkbox and Switch. */
export function ToggleField({
  id,
  label,
  hideLabel,
  description,
  helperText,
  error,
  required,
  disabled,
  size = 'md',
  variant = 'default',
  labelPosition = 'right',
  containerClassName,
  labelClassName,
  helperClassName,
  errorClassName,
  containerProps,
  children,
}: ToggleProps & { id: string; children: React.ReactNode }) {
  const card = variant === 'card'
  return (
    <div
      {...containerProps}
      className={cn('flex w-full flex-col gap-1.5 text-left', containerProps?.className, containerClassName)}
    >
      <label
        htmlFor={id}
        className={cn(
          'group/toggle inline-flex cursor-pointer items-start gap-3 select-none',
          labelPosition === 'left' && 'flex-row-reverse justify-between',
          card &&
            'rounded-ui-lg border border-ui-line-strong bg-ui-field p-3.5 shadow-ui-xs transition-colors duration-150 hover:border-ui-ink-3/60 has-checked:border-ui-accent has-checked:bg-ui-accent-soft has-[[aria-checked=true]]:border-ui-accent has-[[aria-checked=true]]:bg-ui-accent-soft',
          card && error && 'border-ui-danger',
          disabled && 'cursor-not-allowed opacity-50'
        )}
      >
        {children}
        {(label || description) && (
          <span className={cn('flex min-w-0 flex-col', labelPosition === 'left' && 'flex-1', hideLabel && 'sr-only')}>
            {label && (
              <span id={`${id}-label`} className={cn('leading-5 font-medium text-ui-ink', TEXT[size], labelClassName)}>
                {label}
                {required && <RequiredMark />}
              </span>
            )}
            {description && (
              <span id={`${id}-description`} className="mt-0.5 text-[13px] leading-5 text-ui-ink-3">
                {description}
              </span>
            )}
          </span>
        )}
      </label>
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
