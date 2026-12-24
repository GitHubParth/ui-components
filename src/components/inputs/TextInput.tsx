import React, { forwardRef, useId, useState } from 'react'
import { Eye, EyeOff, Loader2, X } from 'lucide-react'
import { cn } from '../internal/cn'
import { Field } from '../internal/Field'
import { splitFieldProps } from '../internal/fieldProps'
import { controlClass, INNER_BUTTON, type ControlProps, type FieldProps } from '../internal/fieldStyles'
import { useForwardedRef } from '../internal/useForwardedRef'

export interface TextInputOwnProps extends FieldProps, ControlProps {
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  /** Fixed text or element before the value, e.g. `https://`. */
  prefix?: React.ReactNode
  /** Fixed text or element after the value, e.g. `.com` or `USD`. */
  suffix?: React.ReactNode
  clearable?: boolean
  onClear?: () => void
  isLoading?: boolean
  inputClassName?: string
  /** The native numeric `size` attribute, which `size` replaces here. */
  htmlSize?: number
}

export interface TextInputProps
  extends TextInputOwnProps,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, keyof TextInputOwnProps> {}

const ICON_SLOT = 'inline-flex shrink-0 items-center text-ui-ink-3 [&_svg]:size-4'

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>((props, ref) => {
  const autoId = useId()
  const id = props.id ?? autoId
  const { field, aria, control } = splitFieldProps(props, id)
  const {
    leftIcon,
    rightIcon,
    prefix,
    suffix,
    clearable,
    onClear,
    isLoading,
    size,
    variant,
    htmlSize,
    type = 'text',
    className,
    inputClassName,
    onChange,
    ...rest
  } = control

  const ownRef = useForwardedRef<HTMLInputElement>(ref)
  const [revealed, setRevealed] = useState(false)
  const [typed, setTyped] = useState(Boolean(rest.defaultValue))

  const isPassword = type === 'password'
  const hasValue = rest.value !== undefined ? rest.value !== '' && rest.value !== null : typed
  const showClear = clearable && hasValue && !field.disabled && !rest.readOnly && !isPassword

  const clear = () => {
    const input = ownRef.current
    if (input && onClear === undefined) {
      // No handler given: behave as if the user emptied the field, so `onChange` still fires.
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, '')
      input.dispatchEvent(new Event('input', { bubbles: true }))
    } else {
      if (input && rest.value === undefined) input.value = ''
      setTyped(false)
      onClear?.()
    }
    input?.focus()
  }

  return (
    <Field {...field}>
      <div
        className={cn(
          controlClass({ size, variant, invalid: Boolean(field.error), disabled: field.disabled }),
          'flex cursor-text items-center gap-2 py-0 focus-within:border-ui-accent focus-within:ring-3 focus-within:ring-ui-accent/20',
          field.error && 'focus-within:border-ui-danger focus-within:ring-ui-danger/20',
          inputClassName,
          className
        )}
        onPointerDown={(e) => {
          // Clicking an icon, prefix or the padding should land the caret in the field.
          if (e.target instanceof Element && !e.target.closest('input,button,a')) {
            e.preventDefault()
            ownRef.current?.focus()
          }
        }}
      >
        {leftIcon && <span className={ICON_SLOT}>{leftIcon}</span>}
        {prefix && <span className="shrink-0 text-ui-ink-3 select-none">{prefix}</span>}
        <input
          {...rest}
          {...aria}
          ref={ownRef}
          id={id}
          type={isPassword && revealed ? 'text' : type}
          size={htmlSize}
          required={field.required}
          disabled={field.disabled}
          onChange={(e) => {
            setTyped(e.target.value !== '')
            onChange?.(e)
          }}
          className="min-w-0 flex-1 self-stretch border-0 bg-transparent p-0 text-inherit outline-none placeholder:text-ui-ink-3 disabled:cursor-not-allowed [&::-webkit-search-cancel-button]:hidden"
        />
        {isLoading && <Loader2 aria-hidden="true" className="size-4 shrink-0 animate-spin text-ui-ink-3" />}
        {showClear && (
          <button type="button" onClick={clear} aria-label="Clear" className={cn(INNER_BUTTON, '-mr-1')}>
            <X className="size-3.5" />
          </button>
        )}
        {suffix && <span className="shrink-0 text-ui-ink-3 select-none">{suffix}</span>}
        {rightIcon && !isPassword && <span className={ICON_SLOT}>{rightIcon}</span>}
        {isPassword && (
          <button
            type="button"
            onClick={() => setRevealed((r) => !r)}
            disabled={field.disabled}
            aria-label={revealed ? 'Hide password' : 'Show password'}
            aria-pressed={revealed}
            className={cn(INNER_BUTTON, '-mr-1')}
          >
            {revealed ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        )}
      </div>
    </Field>
  )
})

TextInput.displayName = 'TextInput'
