import type React from 'react'
import { cn } from '../internal/cn'

export type ModalTone = 'neutral' | 'accent' | 'success' | 'warning' | 'info' | 'danger'

const TONE: Record<ModalTone, string> = {
  neutral: 'bg-ui-muted text-ui-ink-2',
  accent: 'bg-ui-accent-soft text-ui-accent-ink',
  success: 'bg-ui-success-soft text-ui-success-ink',
  warning: 'bg-ui-warning-soft text-ui-warning-ink',
  info: 'bg-ui-info-soft text-ui-info-ink',
  danger: 'bg-ui-danger-soft text-ui-danger-ink',
}

export function ModalIcon({ tone, children }: { tone: ModalTone; children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className={cn('flex size-10 items-center justify-center rounded-full [&_svg]:size-5', TONE[tone])}
    >
      {children}
    </span>
  )
}
