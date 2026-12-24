import React, { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '../buttons/Button'
import { cn } from '../internal/cn'
import { INNER_BUTTON } from '../internal/fieldStyles'
import { Modal, type ModalProps } from './Modal'

export interface InfoModalItem {
  label: React.ReactNode
  value: React.ReactNode
  icon?: React.ReactNode
  /** Adds a copy button. Pass a string to copy something other than a plain-text `value`. */
  copyable?: boolean | string
}

export interface InfoModalOwnProps {
  title: React.ReactNode
  subtitle?: React.ReactNode
  /** Sits beside the title, e.g. a status. */
  badge?: React.ReactNode
  items?: InfoModalItem[]
  closeButtonText?: React.ReactNode
}

export interface InfoModalProps
  extends InfoModalOwnProps,
    Omit<ModalProps, keyof InfoModalOwnProps> {}

export const InfoModal: React.FC<InfoModalProps> = ({
  title,
  subtitle,
  badge,
  items,
  children,
  closeButtonText = 'Done',
  footer,
  onClose,
  ...props
}) => (
  <Modal
    description={subtitle}
    {...props}
    onClose={onClose}
    title={
      badge ? (
        <span className="flex flex-wrap items-center gap-2">
          {title}
          {badge}
        </span>
      ) : (
        title
      )
    }
    footer={footer ?? <Button onClick={onClose}>{closeButtonText}</Button>}
  >
    {(items?.length || children) && (
      <div className="flex flex-col gap-4">
        {items && items.length > 0 && (
          <dl className="divide-y divide-ui-line">
            {items.map((item, i) => (
              <div key={i} className="grid grid-cols-[minmax(7rem,2fr)_3fr] items-start gap-4 py-2.5">
                <dt className="flex items-center gap-2 text-ui-ink-3 [&_svg]:size-4 [&_svg]:shrink-0">
                  {item.icon}
                  {item.label}
                </dt>
                <dd className="flex min-w-0 items-start gap-1.5 text-ui-ink">
                  <span className="min-w-0 break-words">{item.value}</span>
                  <CopyValue item={item} />
                </dd>
              </div>
            ))}
          </dl>
        )}
        {children}
      </div>
    )}
  </Modal>
)

function CopyValue({ item }: { item: InfoModalItem }) {
  const [copied, setCopied] = useState(false)
  const text =
    typeof item.copyable === 'string'
      ? item.copyable
      : item.copyable && ['string', 'number'].includes(typeof item.value)
        ? String(item.value)
        : null
  if (!text) return null
  return (
    <button
      type="button"
      aria-label={copied ? 'Copied' : 'Copy value'}
      onClick={() => {
        navigator.clipboard?.writeText(text).then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 1400)
        })
      }}
      className={cn(INNER_BUTTON, copied && 'text-ui-success-ink')}
    >
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
    </button>
  )
}
