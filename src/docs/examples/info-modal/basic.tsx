import { useState } from 'react'
import { CalendarDays, Fingerprint, Mail, ShieldCheck } from 'lucide-react'
import { Button, InfoModal, ProfileAvatar } from '@thepadhiar/ui-components'

export default function Example() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        View member
      </Button>
      <InfoModal
        isOpen={open}
        onClose={() => setOpen(false)}
        icon={<ProfileAvatar name="Elena Rostova" color="auto" size={48} />}
        title="Elena Rostova"
        subtitle="Platform engineering"
        badge={<span className="rounded-full bg-ui-success-soft px-2 py-0.5 text-xs font-medium text-ui-success-ink">Active</span>}
        items={[
          { label: 'Email', value: 'elena@acme.com', icon: <Mail />, copyable: true },
          { label: 'Role', value: 'Org admin', icon: <ShieldCheck /> },
          { label: 'Member since', value: 'March 4, 2024', icon: <CalendarDays /> },
          { label: 'Member ID', value: 'usr_8f2c41', icon: <Fingerprint />, copyable: true },
        ]}
      />
    </>
  )
}
