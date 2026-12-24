import React, { useEffect, useLayoutEffect, useRef } from 'react'
import { cn } from './cn'
import { useFloating, type Align, type Side } from './useFloating'

interface PopoverProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean
  onClose: () => void
  anchorRef: React.RefObject<HTMLElement | null>
  /** Receives focus again when the popover is dismissed with Escape. */
  returnFocusRef?: React.RefObject<HTMLElement | null>
  side?: Side
  align?: Align
  matchWidth?: boolean
}

type ContentProps = Omit<PopoverProps, 'open'>

function PopoverContent({
  onClose,
  anchorRef,
  returnFocusRef,
  side,
  align,
  matchWidth,
  className,
  children,
  ...props
}: ContentProps) {
  const ref = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  useFloating(anchorRef, ref, true, { side, align, matchWidth })

  // React's own autoFocus fires before the popover is visible, when nothing in it can take focus.
  useLayoutEffect(() => {
    ref.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    closeRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const isInside = (target: EventTarget | null) =>
      target instanceof Node && (ref.current?.contains(target) || anchorRef.current?.contains(target))

    const onPointerDown = (e: PointerEvent) => {
      if (!isInside(e.target)) closeRef.current()
    }
    const onFocusIn = (e: FocusEvent) => {
      if (!isInside(e.target)) closeRef.current()
    }
    // Capture phase plus preventDefault: Escape closes only this layer, not a dialog around it.
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      e.stopPropagation()
      closeRef.current()
      ;(returnFocusRef ?? anchorRef).current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    document.addEventListener('focusin', onFocusIn)
    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('focusin', onFocusIn)
      document.removeEventListener('keydown', onKeyDown, true)
    }
  }, [anchorRef, returnFocusRef])

  return (
    <div
      ref={ref}
      popover="manual"
      {...props}
      className={cn(
        'fixed inset-auto z-50 m-0 max-w-[calc(100vw-1rem)] animate-ui-pop overflow-hidden rounded-ui-lg border border-ui-line bg-ui-raised p-0 text-left text-sm font-normal whitespace-normal text-ui-ink normal-case shadow-ui-pop',
        className
      )}
    >
      {children}
    </div>
  )
}

export function Popover({ open, ...props }: PopoverProps) {
  return open ? <PopoverContent {...props} /> : null
}
