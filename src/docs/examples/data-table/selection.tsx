import { useState } from 'react'
import { DataTable, DeleteModal, Button, type ColumnDef, type RowId } from '@thepadhiar/ui-components'
import { members, type Member } from './members'

const columns: ColumnDef<Member>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'department', header: 'Department', sortable: true },
  { key: 'lastSeen', header: 'Last seen', sortable: true },
]

export default function Example() {
  const [rows, setRows] = useState(members)
  const [selected, setSelected] = useState<RowId[]>([2, 3])
  const [confirming, setConfirming] = useState(false)

  return (
    <>
      <DataTable
        data={rows}
        columns={columns}
        getRowId={(m) => m.id}
        defaultPageSize={5}
        selectable
        selectedIds={selected}
        onSelectionChange={setSelected}
        bulkActions={() => (
          <Button size="sm" variant="danger" onClick={() => setConfirming(true)}>
            Remove
          </Button>
        )}
      />
      <DeleteModal
        isOpen={confirming}
        onClose={() => setConfirming(false)}
        title={`Remove ${selected.length} members?`}
        message="They lose access right away."
        confirmText="Remove"
        onConfirm={() => {
          setRows(rows.filter((m) => !selected.includes(m.id)))
          setSelected([])
          setConfirming(false)
        }}
      />
    </>
  )
}
