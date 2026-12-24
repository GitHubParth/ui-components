import React, { forwardRef, useEffect, useId } from 'react'
import { Check, Minus } from 'lucide-react'
import { cn } from '../internal/cn'
import { splitFieldProps } from '../internal/fieldProps'
import type { FieldSize } from '../internal/fieldStyles'
import { ToggleField, type ToggleProps } from '../internal/ToggleField'
import { useForwardedRef } from '../internal/useForwardedRef'

export interface CheckboxOwnProps extends ToggleProps {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void
  /** Shows a dash. Visual only: `checked` still holds the real value. */
  indeterminate?: boolean
  checkboxClassName?: string
}

export interface CheckboxProps
  extends CheckboxOwnProps,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, keyof CheckboxOwnProps | 'type'> {}

const BOX: Record<FieldSize, string> = { sm: 'size-4', md: 'size-4.5', lg: 'size-5.5' }
const MARK: Record<FieldSize, string> = { sm: 'size-3', md: 'size-3.5', lg: 'size-4' }

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>((props, ref) => {
  const autoId = useId()
  const id = props.id ?? autoId
  const { field, aria, control } = splitFieldProps(props, id)
  const {
    description,
    size = 'md',
    variant,
    labelPosition,
    indeterminate = false,
    onChange,
    className,
    checkboxClassName,
    ...rest
  } = control

  const ownRef = useForwardedRef<HTMLInputElement>(ref)
  useEffect(() => {
    if (ownRef.current) ownRef.current.indeterminate = indeterminate
  }, [ownRef, indeterminate, rest.checked])

  const describedBy = [aria['aria-describedby'], description && `${id}-description`].filter(Boolean).join(' ')

  return (
    <ToggleField
      {...field}
      id={id}
      description={description}
      size={size}
      variant={variant}
      labelPosition={labelPosition}
    >
      <span className={cn('relative inline-flex shrink-0', size === 'lg' ? '-mt-px' : 'mt-px')}>
        <input
          {...rest}
          {...aria}
          aria-labelledby={field.label ? `${id}-label` : rest['aria-labelledby']}
          aria-describedby={describedBy || undefined}
          ref={ownRef}
          id={id}
          type="checkbox"
          required={field.required}
          disabled={field.disabled}
          onChange={(e) => onChange?.(e.target.checked, e)}
          className={cn(
            'peer m-0 cursor-[inherit] appearance-none rounded-[5px] border border-ui-line-strong bg-ui-field shadow-ui-xs outline-none transition-[background-color,border-color,box-shadow] duration-150',
            'group-hover/toggle:border-ui-ink-3 checked:border-ui-accent checked:bg-ui-accent group-hover/toggle:checked:border-ui-accent indeterminate:border-ui-accent indeterminate:bg-ui-accent',
            'focus-visible:ring-3 focus-visible:ring-ui-accent/30',
            field.error && 'border-ui-danger focus-visible:ring-ui-danger/25',
            BOX[size],
            checkboxClassName,
            className
          )}
        />
        <Check
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 m-auto hidden stroke-3 text-ui-accent-fg peer-checked:block peer-indeterminate:hidden [&_path]:animate-ui-check',
            MARK[size]
          )}
        />
        <Minus
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 m-auto hidden stroke-3 text-ui-accent-fg peer-indeterminate:block',
            MARK[size]
          )}
        />
      </span>
    </ToggleField>
  )
})

Checkbox.displayName = 'Checkbox'
