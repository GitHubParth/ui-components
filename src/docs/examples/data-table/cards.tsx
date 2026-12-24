import { DataTable, type ColumnDef } from '@thepadhiar/ui-components'
import { members, type Member } from './members'

const columns: ColumnDef<Member>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'role', header: 'Role', sortable: true },
  { key: 'department', header: 'Department' },
  { key: 'lastSeen', header: 'Last seen', sortable: true },
]

export default function Example() {
  return (
    <DataTable
      variant="cards"
      data={members}
      columns={columns}
      getRowId={(m) => m.id}
      pageSizeOptions={[6, 12, 24]}
      defaultPageSize={6}
    />
  )
}
