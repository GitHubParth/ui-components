import { Checkbox } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-2">
      <Checkbox variant="card" label="Audit log" description="Keep every change for seven years." defaultChecked />
      <Checkbox variant="card" label="IP allowlist" description="Only sign in from known networks." />
    </div>
  )
}
