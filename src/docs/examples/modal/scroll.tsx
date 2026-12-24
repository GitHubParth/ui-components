import { useState } from 'react'
import { Button, Modal } from '@thepadhiar/ui-components'

const sections = ['Purpose', 'Who this covers', 'Granting access', 'Reviewing access', 'Removing access', 'Exceptions']

export default function Example() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Read the access policy
      </Button>
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        size="lg"
        title="Access policy"
        description="Version 2.4, in effect since September 1, 2026."
        footer={<Button onClick={() => setOpen(false)}>I have read this</Button>}
      >
        {sections.map((section) => (
          <section key={section} className="mb-6 last:mb-0">
            <h3 className="mb-1 font-medium text-ui-ink">{section}</h3>
            <p>
              Access follows the role a person holds, not the person. Managers approve requests for their own team, and
              the compliance officer reviews every grant once a quarter. Access that has not been used for 90 days is
              removed, and the person is told by email a week before.
            </p>
          </section>
        ))}
      </Modal>
    </>
  )
}
