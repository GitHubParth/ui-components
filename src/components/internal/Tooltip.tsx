import React, { useRef } from 'react'
import { useFloating, type Side } from './useFloating'

/** The floating label itself. Rendered only while visible; see `useTooltip`. */
export function TooltipBubble({
  id,
  side,
  anchorRef,
  children,
}: {
  id: string
  side: Side
  anchorRef: React.RefObject<HTMLElement | null>
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  useFloating(anchorRef, ref, true, { side, align: 'center', offset: 8 })
  return (
    <div
      ref={ref}
      id={id}
      role="tooltip"
      popover="manual"
      className="pointer-events-none fixed inset-auto z-50 m-0 max-w-64 animate-ui-pop overflow-visible rounded-ui-sm border-0 bg-ui-ink px-2.5 py-1.5 text-xs leading-4 font-medium whitespace-normal text-ui-canvas shadow-ui-pop"
    >
      {children}
    </div>
  )
}
