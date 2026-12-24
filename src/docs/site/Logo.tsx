import { cn } from '../../components/internal/cn'

/** "UI" as one mark: the I slots into the U. Same drawing as favicon.svg. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="4 4 24 24" aria-hidden="true" className={cn('size-6 shrink-0', className)}>
      <path className="fill-ui-ink" d="M4 4h6v12a6 6 0 0 0 12 0V4h6v12a12 12 0 0 1-24 0z" />
      <path className="fill-ui-accent in-[.dark]:fill-ui-accent-ink" d="M13 4h6v12a3 3 0 0 1-6 0z" />
    </svg>
  )
}
