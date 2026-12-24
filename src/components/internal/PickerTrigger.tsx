import React from 'react'
import { X } from 'lucide-react'
import { cn } from './cn'
import { controlClass, INNER_BUTTON, type ControlProps } from './fieldStyles'

interface PickerTriggerProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, ControlProps {
  buttonRef: React.Ref<HTMLButtonElement>
  open: boolean
  invalid?: boolean
  icon?: React.ReactNode
  display: React.ReactNode
  isPlaceholder: boolean
  endIcon?: React.ReactNode
  onClear?: () => void
}

/** The closed state of the date, time and color pickers. */
export function PickerTrigger({
  buttonRef,
  open,
  invalid,
  size,
  variant,
  icon,
  display,
  isPlaceholder,
  endIcon,
  onClear,
  className,
  ...props
}: PickerTriggerProps) {
  return (
    <>
      <button
        {...props}
        ref={buttonRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        className={cn(
          controlClass({ size, variant, invalid, disabled: props.disabled, open }),
          'flex cursor-pointer items-center gap-2',
          onClear && 'pr-9',
          className
        )}
      >
        {icon && <span className="inline-flex shrink-0 text-ui-ink-3 [&_svg]:size-4">{icon}</span>}
        <span className={cn('min-w-0 flex-1 truncate', isPlaceholder && 'text-ui-ink-3')}>{display}</span>
        {endIcon && !onClear && (
          <span className="inline-flex shrink-0 text-ui-ink-3 [&_svg]:size-4">{endIcon}</span>
        )}
      </button>
      {onClear && (
        <button
          type="button"
          aria-label="Clear"
          onClick={onClear}
          className={cn(INNER_BUTTON, 'absolute top-1/2 right-2.5 -translate-y-1/2')}
        >
          <X className="size-3.5" />
        </button>
      )}
    </>
  )
}
