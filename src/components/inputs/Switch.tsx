import React, { forwardRef, useId } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '../internal/cn'
import { splitFieldProps } from '../internal/fieldProps'
import { ToggleField, type ToggleProps } from '../internal/ToggleField'
import { useControllable } from '../internal/useControllable'

export interface SwitchOwnProps extends ToggleProps {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** Shows a spinner in the thumb and blocks changes while a save is in flight. */
  isLoading?: boolean
  /** Icon inside the thumb when on. */
  checkedIcon?: React.ReactNode
  /** Icon inside the thumb when off. */
  uncheckedIcon?: React.ReactNode
  /** Submits `value` (default `"on"`) with a native `<form>` when on. */
  name?: string
  value?: string
  switchClassName?: string
  thumbClassName?: string
}

export interface SwitchProps
  extends SwitchOwnProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof SwitchOwnProps | 'type' | 'children'> {}

const SIZE = {
  sm: { track: 'h-4.5 w-7.5', thumb: 'size-3.5 group-active/toggle:w-4', on: 'translate-x-3 group-active/toggle:translate-x-2.5', icon: '[&_svg]:size-2.5' },
  md: { track: 'h-5.5 w-9.5', thumb: 'size-4.5 group-active/toggle:w-5.5', on: 'translate-x-4 group-active/toggle:translate-x-3', icon: '[&_svg]:size-3' },
  lg: { track: 'h-6.5 w-11.5', thumb: 'size-5.5 group-active/toggle:w-6.5', on: 'translate-x-5 group-active/toggle:translate-x-4', icon: '[&_svg]:size-3.5' },
}

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>((props, ref) => {
  const autoId = useId()
  const id = props.id ?? autoId
  const { field, aria, control } = splitFieldProps(props, id)
  const {
    description,
    size = 'md',
    variant,
    labelPosition = 'left',
    checked: checkedProp,
    defaultChecked = false,
    onChange,
    isLoading = false,
    checkedIcon,
    uncheckedIcon,
    name,
    value = 'on',
    className,
    switchClassName,
    thumbClassName,
    onClick,
    ...rest
  } = control

  const [checked, setChecked] = useControllable(checkedProp, onChange, defaultChecked)
  const disabled = field.disabled || isLoading
  const s = SIZE[size]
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
      <button
        {...rest}
        {...aria}
        ref={ref}
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-required={field.required || undefined}
        aria-busy={isLoading || undefined}
        aria-labelledby={field.label ? `${id}-label` : rest['aria-labelledby']}
        aria-describedby={describedBy || undefined}
        disabled={disabled}
        onClick={(e) => {
          onClick?.(e)
          if (!e.defaultPrevented) setChecked(!checked)
        }}
        className={cn(
          'inline-flex shrink-0 cursor-[inherit] items-center rounded-full p-0.5 outline-none transition-colors duration-200 focus-visible:ring-3 focus-visible:ring-ui-accent/30',
          checked ? 'bg-ui-accent' : 'bg-ui-ink-3/45 group-hover/toggle:bg-ui-ink-3/60',
          field.error && 'ring-2 ring-ui-danger/60',
          s.track,
          className,
          switchClassName
        )}
      >
        <span
          className={cn(
            'flex items-center justify-center rounded-full bg-white text-ui-accent shadow-[0_1px_3px_rgb(0_0_0/0.25)] transition-[translate,width] duration-200 ease-[cubic-bezier(0.3,1.3,0.6,1)]',
            s.thumb,
            s.icon,
            checked && s.on,
            !checked && 'text-slate-500',
            thumbClassName
          )}
        >
          {isLoading ? <Loader2 aria-hidden="true" className="animate-spin" /> : checked ? checkedIcon : uncheckedIcon}
        </span>
      </button>
      {name && checked && <input type="hidden" name={name} value={value} disabled={field.disabled} />}
    </ToggleField>
  )
})

Switch.displayName = 'Switch'
