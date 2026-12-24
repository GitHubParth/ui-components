import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { cn } from '../internal/cn'
import { INNER_BUTTON } from '../internal/fieldStyles'
import { lockScroll } from '../internal/scrollLock'

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

export interface ModalOwnProps {
  isOpen: boolean
  /** Called for every way of dismissing: Escape, backdrop, close button. */
  onClose: () => void
  /** Runs once the closing animation is over. */
  onAfterClose?: () => void
  title?: React.ReactNode
  description?: React.ReactNode
  /** Placed to the left of the title. */
  icon?: React.ReactNode
  children?: React.ReactNode
  footer?: React.ReactNode
  size?: ModalSize
  position?: 'center' | 'top'
  showCloseButton?: boolean
  closeOnOutsideClick?: boolean
  closeOnEsc?: boolean
  /** Focused on open. Defaults to the first form field, or the dialog itself when there is none. */
  initialFocusRef?: React.RefObject<HTMLElement | null>
  overlayClassName?: string
  headerClassName?: string
  bodyClassName?: string
  footerClassName?: string
}

export interface ModalProps
  extends ModalOwnProps,
    Omit<React.HTMLAttributes<HTMLDivElement>, keyof ModalOwnProps> {}

const SIZE: Record<ModalSize, string> = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
  full: 'h-full max-w-none',
}

const EXIT_MS = 150

export function Modal({ isOpen, onAfterClose, ...props }: ModalProps) {
  // Stays mounted through the closing animation, then leaves the DOM entirely.
  const [mounted, setMounted] = useState(isOpen)
  if (isOpen && !mounted) setMounted(true)

  const afterClose = useRef(onAfterClose)
  useEffect(() => {
    afterClose.current = onAfterClose
  }, [onAfterClose])

  useEffect(() => {
    if (isOpen || !mounted) return
    const timer = setTimeout(() => {
      setMounted(false)
      afterClose.current?.()
    }, EXIT_MS)
    return () => clearTimeout(timer)
  }, [isOpen, mounted])

  return mounted ? <ModalDialog {...props} closing={!isOpen} /> : null
}

/**
 * Built on the native `<dialog>`: the browser supplies the focus trap, makes the page behind
 * inert, returns focus on close and keeps the dialog above every z-index.
 */
function ModalDialog({
  closing,
  onClose,
  title,
  description,
  icon,
  children,
  footer,
  size = 'md',
  position = 'center',
  showCloseButton = true,
  closeOnOutsideClick = true,
  closeOnEsc = true,
  initialFocusRef,
  overlayClassName,
  headerClassName,
  bodyClassName,
  footerClassName,
  className,
  ...props
}: Omit<ModalProps, 'isOpen' | 'onAfterClose'> & { closing: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const id = useId()

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (!dialog.open) {
      // jsdom and other test environments do not implement showModal.
      if (typeof dialog.showModal === 'function') dialog.showModal()
      else dialog.setAttribute('open', '')
    }
    const panel = panelRef.current
    const firstField = 'input:not([type="hidden"]):not(:disabled), textarea:not(:disabled), [role="combobox"]:not(:disabled)'
    const target = initialFocusRef?.current ?? panel?.querySelector<HTMLElement>(firstField) ?? panel
    target?.focus()
    const unlock = lockScroll()
    return () => {
      unlock()
      if (typeof dialog.close === 'function') dialog.close()
    }
  }, [initialFocusRef])

  const hasHeader = title || description || icon

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={title ? `${id}-title` : undefined}
      aria-describedby={description ? `${id}-description` : undefined}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || e.defaultPrevented) return
        e.preventDefault()
        e.stopPropagation()
        if (closeOnEsc && !closing) onClose()
      }}
      // Other platform "close" gestures, such as Android's back button.
      onCancel={(e) => {
        if (e.target !== e.currentTarget) return
        e.preventDefault()
        if (closeOnEsc && !closing) onClose()
      }}
      className="fixed inset-0 z-50 m-0 size-full max-h-none max-w-none overflow-hidden border-0 bg-transparent p-0 text-left text-base font-normal whitespace-normal text-ui-ink normal-case backdrop:bg-transparent"
    >
      <div
        aria-hidden="true"
        onClick={() => closeOnOutsideClick && !closing && onClose()}
        className={cn(
          'absolute inset-0 bg-ui-overlay backdrop-blur-[3px]',
          closing ? 'animate-ui-fade-out' : 'animate-ui-fade-in',
          overlayClassName
        )}
      />
      <div
        className={cn(
          'pointer-events-none flex size-full justify-center p-4 sm:p-6',
          position === 'top' ? 'items-start sm:pt-[12vh]' : 'items-center'
        )}
      >
        <div
          {...props}
          ref={panelRef}
          tabIndex={-1}
          className={cn(
            'pointer-events-auto relative flex max-h-full w-full flex-col overflow-hidden rounded-ui-xl border border-ui-line bg-ui-surface shadow-ui-modal outline-none',
            closing ? 'animate-ui-modal-out' : 'animate-ui-modal-in',
            SIZE[size],
            className
          )}
        >
          {hasHeader && (
            <div
              className={cn('flex shrink-0 gap-4 px-6 pt-6 pb-1', showCloseButton && 'pr-14', headerClassName)}
            >
              {icon && <div className="shrink-0">{icon}</div>}
              <div className="min-w-0 flex-1">
                {title && (
                  <h2 id={`${id}-title`} className="text-lg leading-7 font-semibold tracking-[-0.01em] text-ui-ink">
                    {title}
                  </h2>
                )}
                {description && (
                  <div id={`${id}-description`} className="mt-1 text-sm leading-6 text-ui-ink-2">
                    {description}
                  </div>
                )}
              </div>
            </div>
          )}

          {children != null && children !== false && (
            <div
              className={cn(
                'ui-scroll min-h-0 flex-1 overflow-y-auto px-6 pb-6 text-sm leading-6 text-ui-ink-2',
                hasHeader ? 'pt-3' : 'pt-6',
                bodyClassName
              )}
            >
              {children}
            </div>
          )}

          {footer && (
            <div
              className={cn(
                'flex shrink-0 flex-col-reverse gap-2 border-t border-ui-line bg-ui-canvas px-6 py-4 sm:flex-row sm:items-center sm:justify-end',
                (children == null || children === false) && 'mt-5',
                footerClassName
              )}
            >
              {footer}
            </div>
          )}

          {showCloseButton && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className={cn(INNER_BUTTON, 'absolute top-4 right-4 p-2')}
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>
    </dialog>
  )
}
