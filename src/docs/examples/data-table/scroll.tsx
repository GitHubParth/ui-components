import { DataTable, type ColumnDef } from '@thepadhiar/ui-components'
import { members, type Member } from './members'

const columns: ColumnDef<Member>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'email', header: 'Email' },
  { key: 'department', header: 'Department', sortable: true },
  { key: 'permissions', header: 'Permissions', align: 'right', sortable: true },
]

export default function Example() {
  return (
    <DataTable
      title="All members"
      description="Click a row to open the profile."
      data={members}
      columns={columns}
      getRowId={(m) => m.id}
      density="compact"
      maxHeight={280}
      stickyHeader
      striped
      paginated={false}
      searchable={false}
      onRowClick={(m) => alert(`Open ${m.name}`)}
    />
  )
}
