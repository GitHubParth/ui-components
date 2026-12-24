import { Moon, Sun } from 'lucide-react'
import { Switch } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="flex flex-col gap-5">
      <Switch size="sm" labelPosition="right" label="Small" defaultChecked />
      <Switch size="md" labelPosition="right" label="Medium" defaultChecked />
      <Switch size="lg" labelPosition="right" label="Large, with icons" checkedIcon={<Moon />} uncheckedIcon={<Sun />} />
    </div>
  )
}
