import { Lock } from 'lucide-react'
import { TextInput } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <TextInput
      containerClassName="max-w-sm"
      label="Password"
      labelAddon={
        <a href="#/text-input" className="text-ui-accent-ink hover:underline">
          Forgot password?
        </a>
      }
      type="password"
      autoComplete="current-password"
      leftIcon={<Lock />}
      defaultValue="correct horse battery"
    />
  )
}
