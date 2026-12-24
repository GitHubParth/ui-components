import { useState } from 'react'
import { Switch } from '@thepadhiar/ui-components'

export default function Example() {
  const [on, setOn] = useState(false)
  const [saving, setSaving] = useState(false)

  const save = async (next: boolean) => {
    setSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setOn(next)
    setSaving(false)
  }

  return (
    <Switch
      containerClassName="max-w-sm"
      variant="card"
      label="Maintenance mode"
      description="Members see a notice instead of the app."
      checked={on}
      onChange={save}
      isLoading={saving}
    />
  )
}
