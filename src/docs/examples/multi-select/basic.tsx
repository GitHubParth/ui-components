import { useState } from 'react'
import { MultiSelect, type MultiSelectOption } from '@thepadhiar/ui-components'

const permissions: MultiSelectOption[] = [
  { value: 'users:read', label: 'Read users', description: 'users:read', group: 'Users' },
  { value: 'users:create', label: 'Create users', description: 'users:create', group: 'Users' },
  { value: 'users:delete', label: 'Delete users', description: 'users:delete', group: 'Users' },
  { value: 'roles:manage', label: 'Manage roles', description: 'roles:manage', group: 'Administration' },
  { value: 'audit:export', label: 'Export audit log', description: 'audit:export', group: 'Administration' },
]

export default function Example() {
  const [value, setValue] = useState(['users:read', 'users:create', 'audit:export'])

  return (
    <MultiSelect
      containerClassName="max-w-md"
      label="Permissions"
      options={permissions}
      value={value}
      onChange={setValue}
      maxVisibleTags={2}
    />
  )
}
