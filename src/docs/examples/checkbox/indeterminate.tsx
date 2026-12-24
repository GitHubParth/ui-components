import { useState } from 'react'
import { Checkbox } from '@thepadhiar/ui-components'

const scopes = ['Read users', 'Create users', 'Delete users']

export default function Example() {
  const [chosen, setChosen] = useState(['Read users'])

  return (
    <div className="flex flex-col gap-3">
      <Checkbox
        label="All user permissions"
        checked={chosen.length === scopes.length}
        indeterminate={chosen.length > 0 && chosen.length < scopes.length}
        onChange={(on) => setChosen(on ? scopes : [])}
      />
      <div className="flex flex-col gap-3 pl-7.5">
        {scopes.map((scope) => (
          <Checkbox
            key={scope}
            label={scope}
            checked={chosen.includes(scope)}
            onChange={(on) => setChosen(on ? [...chosen, scope] : chosen.filter((s) => s !== scope))}
          />
        ))}
      </div>
    </div>
  )
}
