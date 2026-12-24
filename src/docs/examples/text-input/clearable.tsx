import { TextInput } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <TextInput label="Department" defaultValue="Platform engineering" clearable />
      <TextInput label="Username" defaultValue="elena.rostova" isLoading helperText="Checking that it is free." />
    </div>
  )
}
