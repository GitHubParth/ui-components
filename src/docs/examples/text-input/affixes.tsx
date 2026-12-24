import { Mail, Search } from 'lucide-react'
import { TextInput } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <TextInput label="Email" leftIcon={<Mail />} placeholder="name@company.com" />
      <TextInput label="Workspace address" prefix="https://" suffix=".acme.app" defaultValue="platform" />
      <TextInput label="Spending limit" type="number" prefix="$" suffix="USD" defaultValue={2500} />
      <TextInput label="Search" hideLabel rightIcon={<Search />} placeholder="Search people" variant="filled" />
    </div>
  )
}
