import { Eye, KeyRound, ShieldCheck, UserCog } from 'lucide-react'
import { Select, type SelectOption } from '@thepadhiar/ui-components'

const roles: SelectOption[] = [
  { value: 'super', label: 'Super admin', description: 'Everything, including billing', icon: <ShieldCheck /> },
  { value: 'org', label: 'Org admin', description: 'Members, teams and roles', icon: <UserCog />, badge: 'Common' },
  { value: 'compliance', label: 'Compliance officer', description: 'Audit logs and exports', icon: <KeyRound /> },
  { value: 'viewer', label: 'Viewer', description: 'Read only', icon: <Eye /> },
  { value: 'legacy', label: 'Legacy operator', description: 'No longer assigned', disabled: true },
]

export default function Example() {
  return (
    <Select
      containerClassName="max-w-sm"
      label="Role"
      helperText="You can change this later."
      options={roles}
      defaultValue="org"
      clearable
      required
    />
  )
}
