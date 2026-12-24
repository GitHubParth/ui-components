import { Checkbox } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="flex max-w-sm flex-col gap-5">
      <Checkbox label="Email me a weekly summary" description="Sent on Mondays at 9:00." defaultChecked />
      <Checkbox label="I have read the access policy" required error="Confirm this before continuing." />
      <Checkbox label="Single sign-on" description="Set by your organization." defaultChecked disabled />
    </div>
  )
}
