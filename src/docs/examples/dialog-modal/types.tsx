import { useState } from 'react'
import { Button, DialogModal, type DialogModalProps } from '@thepadhiar/ui-components'

const dialogs: Record<string, Pick<DialogModalProps, 'iconType' | 'title' | 'description' | 'confirmText'>> = {
  Success: { iconType: 'success', title: 'Approve this request?', description: 'Priya gets access to billing right away.', confirmText: 'Approve' },
  Warning: { iconType: 'warning', title: 'Publish the new policy?', description: 'It applies to all 214 members as soon as you publish.', confirmText: 'Publish' },
  Info: { iconType: 'info', title: 'Start a quarterly review?', description: 'Managers are asked to confirm access for their teams.', confirmText: 'Start review' },
  Danger: { iconType: 'danger', title: 'Sign everyone out?', description: 'All active sessions end and unsaved work is lost.', confirmText: 'Sign out all' },
  Custom: { iconType: 'custom', title: 'Leave without saving?', description: 'Your changes to this role will be lost.', confirmText: 'Leave' },
}

export default function Example() {
  const [shown, setShown] = useState('Success')
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-wrap gap-3">
      {Object.keys(dialogs).map((name) => (
        <Button
          key={name}
          variant="outline"
          onClick={() => {
            setShown(name)
            setOpen(true)
          }}
        >
          {name}
        </Button>
      ))}
      <DialogModal {...dialogs[shown]} isOpen={open} onClose={() => setOpen(false)} onConfirm={() => setOpen(false)} />
    </div>
  )
}
