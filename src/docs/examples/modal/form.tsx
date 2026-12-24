import { useState } from 'react'
import { Button, Modal, Select, TextInput } from '@thepadhiar/ui-components'

const roles = ['Org admin', 'Compliance officer', 'Manager', 'Viewer'].map((r) => ({ value: r, label: r }))

export default function Example() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Invite member
      </Button>
      <Modal
        isOpen={open}
        onClose={close}
        title="Invite a member"
        description="They get an email with a link that works for seven days."
        footer={
          <>
            <Button variant="outline" onClick={close}>Cancel</Button>
            <Button variant="primary" onClick={close}>Send invite</Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <TextInput label="Work email" type="email" placeholder="name@company.com" required />
          <Select label="Role" options={roles} defaultValue="Viewer" />
        </div>
      </Modal>
    </>
  )
}
