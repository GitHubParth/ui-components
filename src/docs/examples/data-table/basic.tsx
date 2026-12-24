import { Pencil } from 'lucide-react'
import { DataTable, IconButton, ProfileAvatar, type ColumnDef } from '@thepadhiar/ui-components'
import { members, type Member } from './members'

const tone = {
  Active: 'bg-ui-success-soft text-ui-success-ink',
  Invited: 'bg-ui-warning-soft text-ui-warning-ink',
  Suspended: 'bg-ui-danger-soft text-ui-danger-ink',
}
const options = (values: string[]) => values.map((v) => ({ value: v, label: v }))

const columns: ColumnDef<Member>[] = [
  {
    key: 'name',
    header: 'Member',
    sortable: true,
    render: (m) => (
      <div className="flex items-center gap-3">
        <ProfileAvatar name={m.name} size="sm" color="auto" />
        <div className="min-w-0">
          <div className="font-medium">{m.name}</div>
          <div className="text-[13px] text-ui-ink-3">{m.email}</div>
        </div>
      </div>
    ),
  },
  {
    key: 'role',
    header: 'Role',
    sortable: true,
    filterable: true,
    filterType: 'select',
    filterOptions: options(['Org admin', 'Compliance officer', 'Manager', 'Viewer']),
  },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    filterable: true,
    filterType: 'select',
    filterOptions: options(['Active', 'Invited', 'Suspended']),
    render: (m) => (
      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tone[m.status]}`}>{m.status}</span>
    ),
  },
  { key: 'permissions', header: 'Permissions', sortable: true, align: 'right' },
]

export default function Example() {
  return (
    <DataTable
      data={members}
      columns={columns}
      getRowId={(m) => m.id}
      searchPlaceholder="Search members"
      defaultPageSize={5}
      rowActions={(m) => <IconButton variant="ghost" size="sm" icon={<Pencil />} ariaLabel={`Edit ${m.name}`} />}
    />
  )
}
