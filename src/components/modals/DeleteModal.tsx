import React, { useRef, useState } from 'react'
import { Trash2 } from 'lucide-react'
import { Button } from '../buttons/Button'
import { TextInput } from '../inputs/TextInput'
import { Modal, type ModalProps } from './Modal'
import { ModalIcon } from './ModalIcon'

export interface DeleteModalOwnProps {
  /** Return a promise to have the button show its own loading state until it settles. */
  onConfirm: () => void | Promise<unknown>
  title?: React.ReactNode
  /** Name of what is being deleted, shown on its own line. */
  itemName?: React.ReactNode
  message?: React.ReactNode
  isDeleting?: boolean
  /** The user has to type this before the delete button unlocks. */
  requiredConfirmationText?: string
  confirmText?: React.ReactNode
  cancelText?: React.ReactNode
}

export interface DeleteModalProps
  extends DeleteModalOwnProps,
    Omit<ModalProps, keyof DeleteModalOwnProps> {}

export const DeleteModal: React.FC<DeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Delete this item?',
  itemName,
  message = 'This permanently deletes the item and removes any access it gave. You cannot undo this.',
  isDeleting = false,
  requiredConfirmationText,
  confirmText = 'Delete',
  cancelText = 'Cancel',
  size = 'sm',
  children,
  footer,
  ...props
}) => {
  const [typed, setTyped] = useState('')
  const [wasOpen, setWasOpen] = useState(isOpen)
  const input = useRef<HTMLInputElement>(null)
  const confirmButton = useRef<HTMLButtonElement>(null)

  // Start empty every time it opens, however it was closed last time.
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen)
    if (isOpen) setTyped('')
  }

  const unlocked = !requiredConfirmationText || typed.trim() === requiredConfirmationText.trim()
  const hasBody = itemName || requiredConfirmationText || children

  return (
    <Modal
      initialFocusRef={requiredConfirmationText ? input : undefined}
      {...props}
      isOpen={isOpen}
      onClose={() => !isDeleting && onClose()}
      size={size}
      title={title}
      description={message}
      icon={
        props.icon ?? (
          <ModalIcon tone="danger">
            <Trash2 />
          </ModalIcon>
        )
      }
      footer={
        footer ?? (
          <>
            <Button variant="outline" onClick={onClose} disabled={isDeleting}>
              {cancelText}
            </Button>
            <Button
              ref={confirmButton}
              variant="danger"
              onClick={() => onConfirm()}
              autoLoading
              isLoading={isDeleting}
              disabled={!unlocked}
            >
              {confirmText}
            </Button>
          </>
        )
      }
    >
      {hasBody && (
        <div className="flex flex-col gap-4">
          {itemName && (
            <div className="rounded-ui bg-ui-muted px-3 py-2 font-medium break-words text-ui-ink">{itemName}</div>
          )}
          {children}
          {requiredConfirmationText && (
            <TextInput
              ref={input}
              label={
                <>
                  Type <span className="font-semibold select-text">{requiredConfirmationText}</span> to confirm
                </>
              }
              value={typed}
              autoComplete="off"
              spellCheck={false}
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && unlocked) confirmButton.current?.click()
              }}
            />
          )}
        </div>
      )}
    </Modal>
  )
}
