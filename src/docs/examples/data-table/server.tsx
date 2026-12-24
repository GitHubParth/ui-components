import { useEffect, useState } from 'react'
import {
  DataTable,
  paginateRows,
  searchRows,
  sortRows,
  type ColumnDef,
  type SortState,
} from '@thepadhiar/ui-components'
import { members, type Member } from './members'

const columns: ColumnDef<Member>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'role', header: 'Role', sortable: true },
  { key: 'department', header: 'Department', sortable: true },
]

// Stands in for your API. The helpers are the same ones the table uses in the browser.
async function fetchMembers(search: string, sort: SortState | null, page: number, pageSize: number) {
  await new Promise((resolve) => setTimeout(resolve, 700))
  const found = sortRows(searchRows(members, columns, search), columns, sort)
  return { rows: paginateRows(found, page, pageSize), total: found.length }
}

export default function Example() {
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<SortState | null>(null)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)

  const query = JSON.stringify([search, sort, page, pageSize])
  const [result, setResult] = useState<{ query: string; rows: Member[]; total: number }>()

  useEffect(() => {
    let stale = false
    fetchMembers(search, sort, page, pageSize).then((data) => {
      if (!stale) setResult({ query, ...data })
    })
    return () => {
      stale = true
    }
  }, [query, search, sort, page, pageSize])

  return (
    <DataTable
      serverSide
      data={result?.rows ?? []}
      totalCount={result?.total ?? 0}
      isLoading={result?.query !== query}
      columns={columns}
      getRowId={(m) => m.id}
      search={search}
      onSearchChange={setSearch}
      sort={sort}
      onSortChange={setSort}
      page={page}
      onPageChange={setPage}
      pageSize={pageSize}
      onPageSizeChange={setPageSize}
    />
  )
}
