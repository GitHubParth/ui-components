import type React from 'react'
import { cn } from './cn'

export type FieldSize = 'sm' | 'md' | 'lg'
export type FieldVariant = 'outline' | 'filled'

/** Props shared by every form control in the library. */
export interface FieldProps {
  label?: React.ReactNode
  /** Keeps the label for screen readers but hides it visually. */
  hideLabel?: boolean
  /** Content aligned to the right of the label, e.g. a "Forgot password?" link. */
  labelAddon?: React.ReactNode
  helperText?: React.ReactNode
  /** A message shows below the field; `true` only applies the error style. */
  error?: React.ReactNode
  required?: boolean
  disabled?: boolean
  containerClassName?: string
  labelClassName?: string
  helperClassName?: string
  errorClassName?: string
  /** Any extra attributes for the outer wrapper element. */
  containerProps?: React.HTMLAttributes<HTMLDivElement> & { [data: `data-${string}`]: unknown }
}

/** Props shared by the box-shaped controls (text, select, date, ...). */
export interface ControlProps {
  size?: FieldSize
  variant?: FieldVariant
}

const SIZE: Record<FieldSize, string> = {
  sm: 'min-h-8 px-2.5 py-1 text-base sm:text-[13px]',
  md: 'min-h-9 px-3 py-1.5 text-base sm:text-sm',
  lg: 'min-h-11 px-3.5 py-2 text-base',
}

const VARIANT: Record<FieldVariant, string> = {
  outline: 'border-ui-line-strong bg-ui-field shadow-ui-xs hover:border-ui-ink-3/60',
  filled: 'border-transparent bg-ui-muted hover:bg-ui-muted-hover',
}

/** The one place that decides what a form control looks like. */
export function controlClass({
  size = 'md',
  variant = 'outline',
  invalid,
  disabled,
  open,
}: ControlProps & { invalid?: boolean; disabled?: boolean; open?: boolean }): string {
  return cn(
    'w-full min-w-0 rounded-ui border text-left text-ui-ink outline-none transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-ui-ink-3',
    'focus-visible:border-ui-accent focus-visible:ring-3 focus-visible:ring-ui-accent/20',
    SIZE[size],
    VARIANT[variant],
    open && 'border-ui-accent ring-3 ring-ui-accent/20 hover:border-ui-accent',
    invalid &&
      'border-ui-danger hover:border-ui-danger focus-visible:border-ui-danger focus-visible:ring-ui-danger/20',
    invalid && open && 'border-ui-danger ring-ui-danger/20',
    disabled && 'pointer-events-none cursor-not-allowed bg-ui-muted text-ui-ink-3 opacity-70 shadow-none'
  )
}

/** Small square button that sits inside a control (clear, reveal, remove). */
export const INNER_BUTTON =
  'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-ui-sm p-1 text-ui-ink-3 outline-none transition-colors hover:bg-ui-muted-hover hover:text-ui-ink focus-visible:ring-2 focus-visible:ring-ui-accent/50'
