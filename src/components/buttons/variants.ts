export type ButtonVariant =
  | 'default'
  | 'primary'
  | 'soft'
  | 'success'
  | 'destructive'
  | 'danger'
  | 'outline'
  | 'secondary'
  | 'ghost'
  | 'link'
  | 'info'
  | 'glass'
  | 'shimmer'

export type ButtonSize = 'default' | 'xs' | 'sm' | 'md' | 'lg' | 'icon'

const DANGER =
  'border-transparent bg-ui-danger text-white shadow-ui-button hover:bg-ui-danger-hover focus-visible:ring-ui-danger/50'

/** Shared by Button and IconButton so the two can never drift apart. */
export const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  default: 'border-transparent bg-ui-ink text-ui-canvas shadow-ui-button hover:bg-ui-ink/88',
  primary: 'border-transparent bg-ui-accent text-ui-accent-fg shadow-ui-button hover:bg-ui-accent-hover',
  soft: 'border-transparent bg-ui-accent-soft text-ui-accent-ink hover:bg-ui-accent/20',
  success:
    'border-transparent bg-ui-success text-white shadow-ui-button hover:bg-ui-success-hover focus-visible:ring-ui-success/50',
  destructive: DANGER,
  danger: DANGER,
  outline: 'border-ui-line-strong bg-ui-field text-ui-ink shadow-ui-xs hover:bg-ui-muted',
  secondary: 'border-transparent bg-ui-muted text-ui-ink hover:bg-ui-muted-hover',
  ghost: 'border-transparent bg-transparent text-ui-ink-2 hover:bg-ui-muted hover:text-ui-ink',
  link: 'border-transparent bg-transparent text-ui-accent-ink underline-offset-4 hover:underline',
  info: 'border-transparent bg-ui-info text-white shadow-ui-button hover:bg-ui-info-hover focus-visible:ring-ui-info/50',
  glass:
    'border-ui-line-strong bg-ui-surface/60 text-ui-ink shadow-ui-xs backdrop-blur-md hover:bg-ui-surface/85',
  shimmer: 'overflow-hidden border-transparent bg-ui-ink text-ui-canvas shadow-ui-button hover:bg-ui-ink/92',
}

export const BUTTON_BASE =
  'relative inline-flex shrink-0 cursor-pointer items-center justify-center border font-medium whitespace-nowrap no-underline outline-none select-none transition-[background-color,border-color,color,box-shadow,transform] duration-150 active:translate-y-px focus-visible:ring-3 focus-visible:ring-ui-accent/40 disabled:cursor-not-allowed disabled:opacity-50 disabled:active:translate-y-0 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:shrink-0'
