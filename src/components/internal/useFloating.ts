import { useLayoutEffect, type RefObject } from 'react'

export type Side = 'top' | 'bottom' | 'left' | 'right'
export type Align = 'start' | 'center' | 'end'

interface FloatingOptions {
  side?: Side
  align?: Align
  offset?: number
  /** Make the floating element at least as wide as its anchor. */
  matchWidth?: boolean
}

const EDGE = 8

/**
 * Shows an element in the browser's top layer (native `popover`) and keeps it attached to its
 * anchor. Top layer means it is never clipped by a modal, table or `overflow: hidden` parent,
 * while staying in place in the DOM so theme variables and focus order still apply.
 */
export function useFloating(
  anchorRef: RefObject<HTMLElement | null>,
  floatingRef: RefObject<HTMLElement | null>,
  open: boolean,
  { side = 'bottom', align = 'start', offset = 6, matchWidth = false }: FloatingOptions = {}
) {
  useLayoutEffect(() => {
    const anchor = anchorRef.current
    const el = floatingRef.current
    if (!open || !anchor || !el) return

    // Test environments such as jsdom do not implement the Popover API.
    if (typeof el.showPopover === 'function' && !el.matches(':popover-open')) el.showPopover()

    const place = () => {
      const a = anchor.getBoundingClientRect()
      const vw = document.documentElement.clientWidth
      const vh = window.innerHeight
      if (matchWidth) el.style.width = `${a.width}px`
      const w = el.offsetWidth
      const h = el.offsetHeight

      const room = { top: a.top, bottom: vh - a.bottom, left: a.left, right: vw - a.right }
      const opposite = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' } as const
      const vertical = side === 'top' || side === 'bottom'
      const need = (vertical ? h : w) + offset + EDGE
      const actual = room[side] < need && room[opposite[side]] > room[side] ? opposite[side] : side

      let left: number
      let top: number
      if (vertical) {
        top = actual === 'bottom' ? a.bottom + offset : a.top - offset - h
        left = align === 'start' ? a.left : align === 'end' ? a.right - w : a.left + (a.width - w) / 2
      } else {
        left = actual === 'right' ? a.right + offset : a.left - offset - w
        top = align === 'start' ? a.top : align === 'end' ? a.bottom - h : a.top + (a.height - h) / 2
      }
      el.style.left = `${Math.max(EDGE, Math.min(left, vw - w - EDGE))}px`
      el.style.top = `${Math.max(EDGE, Math.min(top, vh - h - EDGE))}px`
      el.style.setProperty('--ui-pop-shift', actual === 'top' ? '4px' : '-4px')
    }

    place()
    window.addEventListener('scroll', place, true)
    window.addEventListener('resize', place)
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(place)
    observer?.observe(anchor)
    observer?.observe(el)
    return () => {
      window.removeEventListener('scroll', place, true)
      window.removeEventListener('resize', place)
      observer?.disconnect()
    }
  }, [open, anchorRef, floatingRef, side, align, offset, matchWidth])
}
