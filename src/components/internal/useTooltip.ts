import { useEffect, useRef, useState } from 'react'

/** Hover (after `delay`) and keyboard-focus visibility for a tooltip. Escape hides it. */
export function useTooltip(enabled: boolean, delay: number) {
  const [visible, setVisible] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const hide = () => {
    clearTimeout(timer.current)
    setVisible(false)
  }

  return {
    visible: visible && enabled,
    hide,
    showSoon: () => {
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setVisible(true), delay)
    },
    showNow: () => setVisible(true),
  }
}
