import React, { forwardRef, useId, useLayoutEffect, useState } from 'react'
import { cn } from '../internal/cn'
import { Field } from '../internal/Field'
import { splitFieldProps } from '../internal/fieldProps'
import { controlClass, type ControlProps, type FieldProps } from '../internal/fieldStyles'
import { useForwardedRef } from '../internal/useForwardedRef'

export interface TextAreaOwnProps extends FieldProps, ControlProps {
  textareaClassName?: string
  showCount?: boolean
  maxLength?: number
  /** Grow with the content instead of scrolling. */
  autoResize?: boolean
  /** Upper limit for `autoResize`, in rows. */
  maxRows?: number
  resize?: 'none' | 'vertical' | 'horizontal' | 'both'
}

export interface TextAreaProps
  extends TextAreaOwnProps,
    Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, keyof TextAreaOwnProps> {}

const RESIZE = { none: 'resize-none', vertical: 'resize-y', horizontal: 'resize-x', both: 'resize' }

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>((props, ref) => {
  const autoId = useId()
  const id = props.id ?? autoId
  const { field, aria, control } = splitFieldProps(props, id)
  const {
    showCount,
    maxLength,
    autoResize = false,
    maxRows,
    resize = autoResize ? 'none' : 'vertical',
    size,
    variant,
    rows = 4,
    className,
    textareaClassName,
    onChange,
    ...rest
  } = control

  const ownRef = useForwardedRef<HTMLTextAreaElement>(ref)
  const [draft, setDraft] = useState(String(rest.defaultValue ?? ''))
  const text = rest.value !== undefined ? String(rest.value ?? '') : draft
  const nearLimit = maxLength !== undefined && text.length >= maxLength * 0.9

  useLayoutEffect(() => {
    const el = ownRef.current
    if (!el || !autoResize) return
    el.style.height = 'auto'
    const style = getComputedStyle(el)
    const chrome = el.offsetHeight - el.clientHeight
    const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom)
    const limit = maxRows ? parseFloat(style.lineHeight) * maxRows + padding + chrome : Infinity
    const wanted = el.scrollHeight + chrome
    el.style.height = `${Math.min(wanted, limit)}px`
    el.style.overflowY = wanted > limit ? 'auto' : 'hidden'
  }, [ownRef, text, autoResize, maxRows])

  const counter = showCount && (
    <span className={cn('tabular-nums', nearLimit && 'font-medium text-ui-warning-ink')}>
      {text.length}
      {maxLength !== undefined && ` / ${maxLength}`}
    </span>
  )

  return (
    <Field
      {...field}
      labelAddon={
        field.labelAddon || counter ? (
          <span className="flex items-baseline gap-3">
            {field.labelAddon}
            {counter}
          </span>
        ) : undefined
      }
    >
      <textarea
        {...rest}
        {...aria}
        ref={ownRef}
        id={id}
        rows={rows}
        maxLength={maxLength}
        required={field.required}
        disabled={field.disabled}
        onChange={(e) => {
          setDraft(e.target.value)
          onChange?.(e)
        }}
        className={cn(
          controlClass({ size, variant, invalid: Boolean(field.error), disabled: field.disabled }),
          'ui-scroll block py-2 leading-6',
          RESIZE[resize],
          textareaClassName,
          className
        )}
      />
    </Field>
  )
})

TextArea.displayName = 'TextArea'
