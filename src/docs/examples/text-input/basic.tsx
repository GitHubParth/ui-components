import { useState } from 'react'
import { TextInput } from '@thepadhiar/ui-components'

export default function Example() {
  const [email, setEmail] = useState('elena@acme')
  const valid = /^\S+@\S+\.\S+$/.test(email)

  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <TextInput label="Full name" placeholder="Elena Rostova" helperText="As it appears on your badge." required />
      <TextInput
        label="Work email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={!valid && 'Enter a complete address, such as name@company.com.'}
      />
      <TextInput label="Employee ID" defaultValue="EMP-2041" disabled />
    </div>
  )
}
