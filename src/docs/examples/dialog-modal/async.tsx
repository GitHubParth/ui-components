import { useState } from 'react'
import { Button, DialogModal } from '@thepadhiar/ui-components'

export default function Example() {
  const [open, setOpen] = useState(false)

  const publish = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setOpen(false)
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>Publish policy</Button>
      <DialogModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={publish}
        iconType="warning"
        title="Publish the new policy?"
        description="It applies to all 214 members as soon as you publish."
        confirmText="Publish"
      />
    </>
  )
}
