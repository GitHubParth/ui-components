import { Switch } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="flex w-full max-w-md flex-col divide-y divide-ui-line [&>*]:py-4">
      <Switch
        label="Two-factor authentication"
        description="Ask for a code at every sign-in."
        defaultChecked
        labelClassName="font-medium"
      />
      <Switch label="Guest access" description="Let people outside the organization view shared reports." />
      <Switch label="Session recording" description="Not included in your plan." disabled />
    </div>
  )
}
