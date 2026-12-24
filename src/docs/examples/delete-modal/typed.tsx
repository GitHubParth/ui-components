import { useState } from 'react'
import { Button, DeleteModal } from '@thepadhiar/ui-components'

export default function Example() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Delete workspace
      </Button>
      <DeleteModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={async () => {
          await new Promise((resolve) => setTimeout(resolve, 1200))
          setOpen(false)
        }}
        title="Delete the workspace?"
        message="All members, roles and audit logs are deleted. You cannot undo this."
        requiredConfirmationText="acme-platform"
        confirmText="Delete workspace"
      />
    </>
  )
}
