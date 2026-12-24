import { useState } from 'react'
import { Button, DeleteModal } from '@thepadhiar/ui-components'

export default function Example() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Delete role
      </Button>
      <DeleteModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        title="Delete this role?"
        itemName="Billing reviewer"
        message="Eight members lose the access this role gives them. You cannot undo this."
        confirmText="Delete role"
      />
    </>
  )
}
