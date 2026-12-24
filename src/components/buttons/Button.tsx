import React, { forwardRef, useEffect, useRef, useState } from 'react'
import { Check, Loader2, TriangleAlert } from 'lucide-react'
import { cn } from '../internal/cn'
import { BUTTON_BASE, BUTTON_VARIANTS, type ButtonSize, type ButtonVariant } from './variants'

export type { ButtonSize, ButtonVariant } from './variants'

export interface ButtonOwnProps {
  variant?: ButtonVariant
  size?: ButtonSize
  shape?: 'rounded' | 'pill' | 'square'
  isLoading?: boolean
  loadingText?: React.ReactNode
  /** When `onClick` returns a promise, show loading, then a success or error state, by itself. */
  autoLoading?: boolean
  successText?: React.ReactNode
  errorText?: React.ReactNode
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void | Promise<unknown>
  /** Renders a real `<a>` that looks like a button. */
  href?: string
  target?: React.HTMLAttributeAnchorTarget
  rel?: string
  download?: string | boolean
}

export interface ButtonProps
  extends ButtonOwnProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps> {}

const SIZE: Record<ButtonSize, string> = {
  xs: 'h-7 gap-1.5 px-2.5 text-xs [&_svg]:size-3.5',
  sm: 'h-8 gap-1.5 px-3 text-[13px] [&_svg]:size-3.5',
  default: 'h-9 gap-2 px-4 text-sm [&_svg]:size-4',
  md: 'h-9 gap-2 px-4 text-sm [&_svg]:size-4',
  lg: 'h-11 gap-2 px-5.5 text-[15px] [&_svg]:size-4.5',
  icon: 'size-9 p-0 text-sm [&_svg]:size-4',
}

const SHAPE = { rounded: 'rounded-ui', pill: 'rounded-full', square: 'rounded-none' }

/** How long the success or error state stays before the button returns to normal. */
const RESULT_MS = 1600

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'default',
      size = 'default',
      shape = 'rounded',
      isLoading = false,
      loadingText,
      autoLoading = false,
      successText,
      errorText,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      className,
      type = 'button',
      onClick,
      href,
      target,
      rel,
      download,
      ...props
    },
    ref
  ) => {
    const [phase, setPhase] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
    useEffect(() => () => clearTimeout(timer.current), [])

    const loading = isLoading || phase === 'loading'
    const inactive = disabled || loading

    const finish = (result: 'success' | 'error') => {
      setPhase(result)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setPhase('idle'), RESULT_MS)
    }

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      const result = onClick?.(event)
      if (!autoLoading || !(result instanceof Promise)) return
      setPhase('loading')
      result.then(
        () => finish('success'),
        (reason) => {
          finish('error')
          throw reason // keep the rejection visible to the app's own error reporting
        }
      )
    }

    const classes = cn(
      BUTTON_BASE,
      BUTTON_VARIANTS[variant] ?? BUTTON_VARIANTS.default,
      SIZE[size] ?? SIZE.default,
      SHAPE[shape],
      variant === 'link' && 'h-auto px-0',
      fullWidth && 'w-full',
      loading && 'disabled:cursor-progress disabled:opacity-80',
      className
    )

    let content: React.ReactNode
    if (loading && loadingText) {
      content = (
        <>
          <Loader2 aria-hidden="true" className="animate-spin" />
          <span>{loadingText}</span>
        </>
      )
    } else if (phase === 'success' || phase === 'error') {
      const Icon = phase === 'success' ? Check : TriangleAlert
      content = (
        <>
          <Icon aria-hidden="true" className="[&_path]:animate-ui-check" />
          <span>{(phase === 'success' ? successText : errorText) ?? children}</span>
        </>
      )
    } else {
      // While loading without a loadingText the label keeps its space, so the button never resizes.
      const hidden = loading && 'opacity-0'
      content = (
        <>
          {loading && <Loader2 aria-hidden="true" className="absolute animate-spin" />}
          {leftIcon && <span className={cn('inline-flex shrink-0', hidden)}>{leftIcon}</span>}
          {children != null && children !== false && <span className={cn(hidden)}>{children}</span>}
          {rightIcon && <span className={cn('inline-flex shrink-0', hidden)}>{rightIcon}</span>}
        </>
      )
    }

    const inner = (
      <>
        {variant === 'shimmer' && !inactive && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-2/5 animate-ui-shimmer bg-linear-to-r from-transparent via-ui-canvas/25 to-transparent"
          />
        )}
        {content}
      </>
    )

    if (href !== undefined) {
      return (
        <a
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
          ref={ref as unknown as React.Ref<HTMLAnchorElement>}
          href={inactive ? undefined : href}
          target={target}
          rel={rel ?? (target === '_blank' ? 'noreferrer' : undefined)}
          download={download}
          aria-disabled={inactive || undefined}
          aria-busy={loading || undefined}
          onClick={handleClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
          className={classes}
        >
          {inner}
        </a>
      )
    }

    return (
      <button
        {...props}
        ref={ref}
        type={type}
        disabled={inactive}
        aria-busy={loading || undefined}
        onClick={handleClick}
        className={classes}
      >
        {inner}
      </button>
    )
  }
)

Button.displayName = 'Button'
