import React, { forwardRef, useId } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '../internal/cn'
import { TooltipBubble } from '../internal/Tooltip'
import { useForwardedRef } from '../internal/useForwardedRef'
import { useTooltip } from '../internal/useTooltip'
import { BUTTON_BASE, BUTTON_VARIANTS, type ButtonSize, type ButtonVariant } from './variants'

export interface IconButtonOwnProps {
  icon: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  shape?: 'circle' | 'square' | 'rounded'
  tooltip?: React.ReactNode
  tooltipSide?: 'top' | 'bottom' | 'left' | 'right'
  /** Milliseconds of hover before the tooltip shows. Keyboard focus shows it at once. */
  tooltipDelay?: number
  /** Accessible name. Falls back to `aria-label`, then to a string `tooltip`. */
  ariaLabel?: string
  /** Small counter or dot in the top corner. `true` draws a dot. */
  badge?: number | string | boolean
}

export interface IconButtonProps
  extends IconButtonOwnProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof IconButtonOwnProps> {}

const SIZE: Record<ButtonSize, string> = {
  xs: 'size-7 [&_svg]:size-3.5',
  sm: 'size-8 [&_svg]:size-4',
  default: 'size-9 [&_svg]:size-4',
  md: 'size-9 [&_svg]:size-4',
  icon: 'size-9 [&_svg]:size-4',
  lg: 'size-11 [&_svg]:size-5',
}

const SHAPE = { circle: 'rounded-full', square: 'rounded-none', rounded: 'rounded-ui' }

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      variant = 'secondary',
      size = 'default',
      shape = 'rounded',
      isLoading = false,
      tooltip,
      tooltipSide = 'top',
      tooltipDelay = 300,
      ariaLabel,
      badge,
      disabled,
      className,
      type = 'button',
      onPointerEnter,
      onPointerLeave,
      onFocus,
      onBlur,
      onClick,
      ...props
    },
    ref
  ) => {
    const ownRef = useForwardedRef<HTMLButtonElement>(ref)
    const tipId = useId()
    const inactive = disabled || isLoading
    const tip = useTooltip(Boolean(tooltip) && !inactive, tooltipDelay)

    return (
      <>
        <button
          {...props}
          ref={ownRef}
          type={type}
          disabled={inactive}
          aria-label={
            ariaLabel ?? props['aria-label'] ?? (typeof tooltip === 'string' ? tooltip : 'Action button')
          }
          aria-describedby={[props['aria-describedby'], tip.visible && tipId].filter(Boolean).join(' ') || undefined}
          aria-busy={isLoading || undefined}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') tip.showSoon()
            onPointerEnter?.(e)
          }}
          onPointerLeave={(e) => {
            tip.hide()
            onPointerLeave?.(e)
          }}
          onFocus={(e) => {
            if (e.currentTarget.matches(':focus-visible')) tip.showNow()
            onFocus?.(e)
          }}
          onBlur={(e) => {
            tip.hide()
            onBlur?.(e)
          }}
          onClick={(e) => {
            tip.hide()
            onClick?.(e)
          }}
          className={cn(
            BUTTON_BASE,
            BUTTON_VARIANTS[variant] ?? BUTTON_VARIANTS.secondary,
            SIZE[size] ?? SIZE.default,
            SHAPE[shape],
            badge && 'overflow-visible',
            className
          )}
        >
          {isLoading ? <Loader2 aria-hidden="true" className="animate-spin" /> : icon}
          {badge && (
            <span
              className={cn(
                'absolute rounded-full bg-ui-danger text-[10px] leading-4 font-semibold text-white tabular-nums ring-2 ring-ui-surface',
                badge === true ? '-top-0.5 -right-0.5 size-2' : '-top-1.5 -right-1.5 h-4 min-w-4 px-1 text-center'
              )}
            >
              {badge === true ? null : badge}
            </span>
          )}
        </button>
        {tip.visible && (
          <TooltipBubble id={tipId} side={tooltipSide} anchorRef={ownRef}>
            {tooltip}
          </TooltipBubble>
        )}
      </>
    )
  }
)

IconButton.displayName = 'IconButton'
