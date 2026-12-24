import React from 'react'
import { Check, CircleHelp, Info, ShieldAlert, TriangleAlert } from 'lucide-react'
import { Button, type ButtonVariant } from '../buttons/Button'
import { Modal, type ModalProps } from './Modal'
import { ModalIcon, type ModalTone } from './ModalIcon'

export interface DialogModalOwnProps {
  /** Return a promise to have the button show its own loading state until it settles. */
  onConfirm: () => void | Promise<unknown>
  title: React.ReactNode
  /** Overrides the icon that comes with `iconType`. `null` removes it. */
  icon?: React.ReactNode
  iconType?: 'success' | 'warning' | 'info' | 'danger' | 'custom'
  confirmText?: React.ReactNode
  cancelText?: React.ReactNode
  confirmVariant?: ButtonVariant
  isLoading?: boolean
  confirmDisabled?: boolean
}

export interface DialogModalProps
  extends DialogModalOwnProps,
    Omit<ModalProps, keyof DialogModalOwnProps> {}

const THEME: Record<NonNullable<DialogModalOwnProps['iconType']>, { tone: ModalTone; icon: React.ReactNode }> = {
  success: { tone: 'success', icon: <Check /> },
  warning: { tone: 'warning', icon: <TriangleAlert /> },
  info: { tone: 'info', icon: <Info /> },
  danger: { tone: 'danger', icon: <ShieldAlert /> },
  custom: { tone: 'accent', icon: <CircleHelp /> },
}

export const DialogModal: React.FC<DialogModalProps> = ({
  onConfirm,
  icon,
  iconType = 'custom',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  confirmVariant = iconType === 'danger' ? 'danger' : 'primary',
  isLoading = false,
  confirmDisabled = false,
  footer,
  onClose,
  ...props
}) => {
  const theme = THEME[iconType] ?? THEME.custom
  return (
    <Modal
      {...props}
      onClose={() => !isLoading && onClose()}
      icon={icon === null ? undefined : <ModalIcon tone={theme.tone}>{icon ?? theme.icon}</ModalIcon>}
      footer={
        footer ?? (
          <>
            <Button variant="outline" onClick={onClose} disabled={isLoading}>
              {cancelText}
            </Button>
            <Button
              variant={confirmVariant}
              onClick={() => onConfirm()}
              autoLoading
              isLoading={isLoading}
              disabled={confirmDisabled}
            >
              {confirmText}
            </Button>
          </>
        )
      }
    />
  )
}
