import React, { useMemo } from 'react'
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, ChevronsUpDown, Inbox, Search, SearchX } from 'lucide-react'
import { Button } from '../buttons/Button'
import { Checkbox } from '../inputs/Checkbox'
import { Select } from '../inputs/Select'
import { TextInput } from '../inputs/TextInput'
import { cn } from '../internal/cn'
import { useControllable } from '../internal/useControllable'
import { pageRange } from './pageRange'
import { filterRows, getColumnValue, paginateRows, searchRows, sortRows } from './process'
import type { ColumnDef, DataTableProps, FilterState, RowId, SortState, TableDensity } from './types'

const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' }
const CELL: Record<TableDensity, string> = {
  compact: 'px-3 py-1.5 text-[13px]',
  comfortable: 'px-4 py-3 text-sm',
  spacious: 'px-5 py-4.5 text-sm',
}
const HEAD: Record<TableDensity, string> = { compact: 'h-8 px-3', comfortable: 'h-10 px-4', spacious: 'h-12 px-5' }
const NO_IDS: RowId[] = []
const NO_FILTERS: FilterState = {}

export function DataTable<T>(props: DataTableProps<T>) {
  const {
    data,
    columns,
    getRowId,
    variant = 'bordered',
    density = 'comfortable',
    striped = false,
    stickyHeader = false,
    maxHeight,
    title,
    description,
    toolbar,
    searchable = true,
    searchPlaceholder = 'Search',
    search: searchProp,
    onSearchChange,
    sort: sortProp,
    onSortChange,
    defaultSort = null,
    filters: filtersProp,
    onFiltersChange,
    selectable = false,
    selectedIds: selectedProp,
    defaultSelectedIds = NO_IDS,
    onSelectionChange,
    isRowSelectable,
    bulkActions,
    paginated = true,
    page: pageProp,
    onPageChange,
    pageSize: pageSizeProp,
    pageSizeOptions = [5, 10, 25, 50],
    defaultPageSize = pageSizeOptions[1] ?? pageSizeOptions[0] ?? 10,
    onPageSizeChange,
    serverSide = false,
    totalCount,
    isLoading = false,
    emptyMessage = 'Nothing here yet.',
    emptyState,
    onRowClick,
    rowActions,
    rowClassName,
    tableClassName,
    className,
    ...rest
  } = props

  const [search, setSearchRaw] = useControllable(searchProp, onSearchChange, '')
  const [sort, setSortRaw] = useControllable<SortState | null>(sortProp, onSortChange, defaultSort)
  const [filters, setFiltersRaw] = useControllable<FilterState>(filtersProp, onFiltersChange, NO_FILTERS)
  const [selectedIds, setSelectedIds] = useControllable<RowId[]>(selectedProp, onSelectionChange, defaultSelectedIds)
  const [requestedPage, setPage] = useControllable(pageProp, onPageChange, 1)
  const [pageSize, setPageSize] = useControllable(pageSizeProp, onPageSizeChange, defaultPageSize)

  const setSearch = (value: string) => {
    setSearchRaw(value)
    setPage(1)
  }
  const setFilters = (next: FilterState) => {
    setFiltersRaw(next)
    setPage(1)
  }
  const toggleSort = (key: string) => {
    const next: SortState | null =
      sort?.key !== key ? { key, direction: 'asc' } : sort.direction === 'asc' ? { key, direction: 'desc' } : null
    setSortRaw(next)
    setPage(1)
  }

  const processed = useMemo(() => {
    if (serverSide) return data
    const found = searchable ? searchRows(data, columns, search) : data
    return sortRows(filterRows(found, columns, filters), columns, sort)
  }, [data, columns, search, filters, sort, serverSide, searchable])

  const total = serverSide ? (totalCount ?? data.length) : processed.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  // Deleting the last row of the last page must not strand the user on an empty page.
  const page = Math.min(Math.max(1, requestedPage), totalPages)
  const rows = serverSide || !paginated ? processed : paginateRows(processed, page, pageSize)

  const shown = columns.filter((c) => !c.hidden)
  const filterable = columns.filter((c) => c.filterable)
  const filterCount = Object.values(filters).filter(Boolean).length
  const isNarrowed = filterCount > 0 || search.trim() !== ''

  const selected = new Set(selectedIds)
  const pageIds = rows.filter((r) => isRowSelectable?.(r) ?? true).map(getRowId)
  const pageSelected = pageIds.filter((id) => selected.has(id)).length
  const toggleRow = (id: RowId, on: boolean) =>
    setSelectedIds(on ? [...selectedIds, id] : selectedIds.filter((x) => x !== id))
  const togglePage = (on: boolean) => {
    const others = selectedIds.filter((id) => !pageIds.includes(id))
    setSelectedIds(on ? [...others, ...pageIds] : others)
  }

  const body: BodyProps<T> = {
    rows,
    columns: shown,
    getRowId,
    sort,
    onToggleSort: toggleSort,
    rowActions,
    onRowClick,
    rowClassName,
    selection: selectable
      ? { selected, toggleRow, togglePage, isRowSelectable, pageSelected, pageTotal: pageIds.length }
      : undefined,
  }

  const showBulk = selectable && selectedIds.length > 0
  const hasToolbar = searchable || filterable.length > 0 || toolbar || showBulk
  const boxed = variant === 'bordered'

  return (
    <div {...rest} className={cn('flex flex-col gap-3 text-ui-ink', className)}>
      {(title || description) && (
        <div>
          {title && <div className="text-base font-semibold">{title}</div>}
          {description && <div className="mt-0.5 text-sm text-ui-ink-3">{description}</div>}
        </div>
      )}

      {hasToolbar && (
        <div className="flex min-h-8 flex-wrap items-center gap-2">
          {showBulk ? (
            <>
              <span aria-live="polite" className="mr-1 text-sm font-medium tabular-nums">
                {selectedIds.length} selected
              </span>
              {bulkActions?.(selectedIds, () => setSelectedIds([]))}
              <Button variant="ghost" size="sm" onClick={() => setSelectedIds([])}>
                Clear selection
              </Button>
            </>
          ) : (
            <>
              {searchable && (
                <TextInput
                  size="sm"
                  type="search"
                  label={searchPlaceholder}
                  hideLabel
                  leftIcon={<Search />}
                  placeholder={searchPlaceholder}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  clearable
                  containerClassName="min-w-48 flex-1 sm:max-w-72"
                />
              )}
              {filterable.map((column) => (
                <ColumnFilter
                  key={column.key}
                  column={column}
                  value={filters[column.key] ?? ''}
                  onChange={(value) => setFilters({ ...filters, [column.key]: value })}
                />
              ))}
              {filterCount > 0 && (
                <Button variant="ghost" size="sm" onClick={() => setFilters({})}>
                  Clear filters
                </Button>
              )}
              {toolbar && <div className="ml-auto flex items-center gap-2">{toolbar}</div>}
            </>
          )}
        </div>
      )}

      <div
        aria-busy={isLoading || undefined}
        className={cn(
          'relative',
          boxed && 'overflow-hidden rounded-ui-lg border border-ui-line bg-ui-surface shadow-ui-xs'
        )}
      >
        {isLoading && rows.length > 0 && (
          <div className="absolute inset-x-0 top-0 z-20 h-0.5 overflow-hidden bg-ui-accent-soft">
            <div className="h-full w-2/5 animate-ui-progress bg-ui-accent" />
          </div>
        )}
        <div
          style={{ maxHeight }}
          className={cn(
            'ui-scroll overflow-x-auto transition-opacity duration-200',
            maxHeight !== undefined && 'overflow-y-auto',
            isLoading && rows.length > 0 && 'pointer-events-none opacity-55'
          )}
        >
          {rows.length === 0 && !isLoading ? (
            (emptyState ?? (
              <EmptyState
                narrowed={isNarrowed}
                message={emptyMessage}
                boxed={!boxed}
                onReset={() => {
                  setSearchRaw('')
                  setFilters({})
                }}
              />
            ))
          ) : variant === 'cards' ? (
            <CardsBody {...body} skeletons={rows.length === 0 ? 6 : 0} />
          ) : (
            <TableBody
              {...body}
              boxed={boxed}
              density={density}
              striped={striped}
              stickyHeader={stickyHeader}
              className={tableClassName}
              skeletons={rows.length === 0 ? Math.min(pageSize, 8) : 0}
            />
          )}
        </div>
      </div>

      {paginated && (
        <Pagination
          page={page}
          totalPages={totalPages}
          total={total}
          pageSize={pageSize}
          pageSizeOptions={pageSizeOptions}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size)
            setPage(1)
          }}
        />
      )}
    </div>
  )
}

interface BodyProps<T> {
  rows: T[]
  columns: ColumnDef<T>[]
  getRowId: (row: T) => RowId
  sort: SortState | null
  onToggleSort: (key: string) => void
  rowActions?: (row: T) => React.ReactNode
  onRowClick?: (row: T) => void
  rowClassName?: DataTableProps<T>['rowClassName']
  selection?: {
    selected: Set<RowId>
    toggleRow: (id: RowId, on: boolean) => void
    togglePage: (on: boolean) => void
    isRowSelectable?: (row: T) => boolean
    pageSelected: number
    pageTotal: number
  }
}

function cellContent<T>(row: T, column: ColumnDef<T>): React.ReactNode {
  const value = getColumnValue(row, column)
  if (column.render) return column.render(row, value)
  return value == null || value === '' ? <span className="text-ui-ink-3">Not set</span> : String(value)
}

const rowClassOf = <T,>(rowClassName: DataTableProps<T>['rowClassName'], row: T, i: number) =>
  typeof rowClassName === 'function' ? rowClassName(row, i) : rowClassName

/** Makes a row or card clickable without swallowing clicks on the controls inside it. */
function clickProps<T>(row: T, onRowClick: ((row: T) => void) | undefined) {
  if (!onRowClick) return {}
  const fromControl = (e: React.SyntheticEvent) =>
    e.target !== e.currentTarget && e.target instanceof Element && e.target.closest('button,a,input,label,select,textarea,dialog')
  return {
    tabIndex: 0,
    onClick: (e: React.MouseEvent) => !fromControl(e) && onRowClick(row),
    onKeyDown: (e: React.KeyboardEvent) => e.key === 'Enter' && e.target === e.currentTarget && onRowClick(row),
  }
}

function ColumnFilter<T>({
  column,
  value,
  onChange,
}: {
  column: ColumnDef<T>
  value: string
  onChange: (value: string) => void
}) {
  if (column.filterType === 'select') {
    const all = column.filterPlaceholder ?? `Any ${column.header.toLowerCase()}`
    return (
      <Select
        size="sm"
        label={`Filter by ${column.header}`}
        hideLabel
        options={[{ value: '', label: all }, ...(column.filterOptions ?? [])]}
        value={value}
        onChange={onChange}
        containerClassName="w-auto"
        buttonClassName={cn('w-auto min-w-28', !value && 'text-ui-ink-2')}
      />
    )
  }
  return (
    <TextInput
      size="sm"
      label={`Filter by ${column.header}`}
      hideLabel
      placeholder={column.filterPlaceholder ?? column.header}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      clearable
      containerClassName="w-40"
    />
  )
}

function SortIcon({ direction }: { direction?: 'asc' | 'desc' }) {
  const Icon = direction === 'asc' ? ArrowUp : direction === 'desc' ? ArrowDown : ChevronsUpDown
  return (
    <Icon
      aria-hidden="true"
      className={cn(
        'size-3.5 shrink-0 transition-opacity',
        !direction && 'opacity-45 group-hover/sort:opacity-100'
      )}
    />
  )
}

const Skeleton = ({ className }: { className?: string }) => (
  <span className={cn('block h-3.5 animate-pulse rounded-full bg-ui-muted-hover', className)} />
)

function TableBody<T>({
  rows,
  columns,
  getRowId,
  sort,
  onToggleSort,
  rowActions,
  onRowClick,
  rowClassName,
  selection,
  boxed,
  density,
  striped,
  stickyHeader,
  className,
  skeletons,
}: BodyProps<T> & {
  boxed: boolean
  density: TableDensity
  striped: boolean
  stickyHeader: boolean
  className?: string
  skeletons: number
}) {
  const columnCount = columns.length + (selection ? 1 : 0) + (rowActions ? 1 : 0)
  return (
    <table className={cn('w-full border-separate border-spacing-0', className)}>
      <thead>
        <tr
          className={cn(
            '[&>th]:border-b [&>th]:border-ui-line [&>th]:bg-ui-canvas',
            !boxed && '[&>th]:border-ui-line-strong [&>th]:bg-transparent',
            stickyHeader && '[&>th]:sticky [&>th]:top-0 [&>th]:z-10',
            stickyHeader && !boxed && '[&>th]:bg-ui-surface'
          )}
        >
          {selection && (
            <th className={cn('w-px', HEAD[density])}>
              <Checkbox
                size="sm"
                aria-label="Select all rows on this page"
                checked={selection.pageTotal > 0 && selection.pageSelected === selection.pageTotal}
                indeterminate={selection.pageSelected > 0 && selection.pageSelected < selection.pageTotal}
                disabled={selection.pageTotal === 0}
                onChange={selection.togglePage}
                containerClassName="w-auto"
              />
            </th>
          )}
          {columns.map((column) => {
            const direction = sort?.key === column.key ? sort.direction : undefined
            const label = column.renderHeader?.() ?? column.header
            return (
              <th
                key={column.key}
                scope="col"
                style={{ width: column.width }}
                aria-sort={
                  !column.sortable ? undefined : direction === 'asc' ? 'ascending' : direction === 'desc' ? 'descending' : 'none'
                }
                className={cn(
                  'text-[13px] font-medium whitespace-nowrap text-ui-ink-3',
                  HEAD[density],
                  ALIGN[column.align ?? 'left'],
                  column.headerClassName
                )}
              >
                {column.sortable ? (
                  <button
                    type="button"
                    onClick={() => onToggleSort(column.key)}
                    className={cn(
                      'group/sort -mx-1.5 inline-flex cursor-pointer items-center gap-1 rounded-ui-sm px-1.5 py-0.5 outline-none transition-colors select-none hover:text-ui-ink focus-visible:ring-2 focus-visible:ring-ui-accent/50',
                      direction && 'text-ui-ink'
                    )}
                  >
                    {label}
                    <SortIcon direction={direction} />
                  </button>
                ) : (
                  label
                )}
              </th>
            )
          })}
          {rowActions && (
            <th className={HEAD[density]}>
              <span className="sr-only">Actions</span>
            </th>
          )}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: skeletons }, (_, i) => (
          <tr key={i}>
            {Array.from({ length: columnCount }, (_, c) => (
              <td key={c} className={cn('border-b border-ui-line', CELL[density])}>
                <Skeleton className={['w-3/4', 'w-1/2', 'w-2/3'][(i + c) % 3]} />
              </td>
            ))}
          </tr>
        ))}
        {rows.map((row, i) => {
          const id = getRowId(row)
          const isSelected = selection?.selected.has(id) ?? false
          return (
            <tr
              key={id}
              aria-selected={selection ? isSelected : undefined}
              {...clickProps(row, onRowClick)}
              className={cn(
                'transition-colors duration-100 outline-none last:[&>td]:border-b-0 [&>td]:border-b [&>td]:border-ui-line hover:bg-ui-muted/60 focus-visible:bg-ui-muted',
                striped && i % 2 === 1 && 'bg-ui-muted/40',
                isSelected && 'bg-ui-accent-soft hover:bg-ui-accent-soft',
                onRowClick && 'cursor-pointer',
                rowClassOf(rowClassName, row, i)
              )}
            >
              {selection && (
                <td className={cn('w-px', CELL[density])}>
                  <Checkbox
                    size="sm"
                    aria-label={`Select row ${i + 1}`}
                    checked={isSelected}
                    disabled={!(selection.isRowSelectable?.(row) ?? true)}
                    onChange={(on) => selection.toggleRow(id, on)}
                    containerClassName="w-auto"
                  />
                </td>
              )}
              {columns.map((column) => (
                <td key={column.key} className={cn(CELL[density], ALIGN[column.align ?? 'left'], column.className)}>
                  {cellContent(row, column)}
                </td>
              ))}
              {rowActions && (
                <td className={cn('w-px text-right whitespace-nowrap', CELL[density], 'py-0')}>{rowActions(row)}</td>
              )}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

function CardsBody<T>({
  rows,
  columns,
  getRowId,
  sort,
  onToggleSort,
  rowActions,
  onRowClick,
  rowClassName,
  selection,
  skeletons,
}: BodyProps<T> & { skeletons: number }) {
  const sortable = columns.filter((c) => c.sortable)
  const [primary, ...others] = columns
  const card = 'flex flex-col gap-3 rounded-ui-lg border border-ui-line bg-ui-surface p-4 shadow-ui-xs'

  return (
    <div className="flex flex-col gap-3 p-px">
      {sortable.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[13px] text-ui-ink-3">Sort by</span>
          {sortable.map((column) => {
            const direction = sort?.key === column.key ? sort.direction : undefined
            return (
              <button
                key={column.key}
                type="button"
                aria-pressed={Boolean(direction)}
                onClick={() => onToggleSort(column.key)}
                className={cn(
                  'group/sort inline-flex cursor-pointer items-center gap-1 rounded-ui-sm px-2 py-1 text-[13px] text-ui-ink-2 outline-none transition-colors hover:bg-ui-muted focus-visible:ring-2 focus-visible:ring-ui-accent/50',
                  direction && 'bg-ui-muted font-medium text-ui-ink'
                )}
              >
                {column.header}
                <SortIcon direction={direction} />
              </button>
            )
          })}
        </div>
      )}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,16rem),1fr))] gap-3">
        {Array.from({ length: skeletons }, (_, i) => (
          <div key={i} className={card}>
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="w-full" />
            <Skeleton className="w-3/4" />
          </div>
        ))}
        {rows.map((row, i) => {
          const id = getRowId(row)
          const isSelected = selection?.selected.has(id) ?? false
          return (
            <div
              key={id}
              {...clickProps(row, onRowClick)}
              className={cn(
                card,
                'outline-none transition-[border-color,background-color] duration-150 hover:border-ui-line-strong focus-visible:ring-3 focus-visible:ring-ui-accent/30',
                isSelected && 'border-ui-accent bg-ui-accent-soft hover:border-ui-accent',
                onRowClick && 'cursor-pointer',
                rowClassOf(rowClassName, row, i)
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-3">
                  {selection && (
                    <Checkbox
                      size="sm"
                      aria-label={`Select row ${i + 1}`}
                      checked={isSelected}
                      disabled={!(selection.isRowSelectable?.(row) ?? true)}
                      onChange={(on) => selection.toggleRow(id, on)}
                      containerClassName="w-auto"
                    />
                  )}
                  <div className="min-w-0 text-sm font-medium">{primary && cellContent(row, primary)}</div>
                </div>
                {rowActions && <div className="-my-1 shrink-0">{rowActions(row)}</div>}
              </div>
              <dl className="flex flex-col gap-1.5 text-[13px]">
                {others.map((column) => (
                  <div key={column.key} className="flex items-center justify-between gap-4">
                    <dt className="shrink-0 text-ui-ink-3">{column.header}</dt>
                    <dd className="min-w-0 truncate text-right">{cellContent(row, column)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function EmptyState({
  narrowed,
  message,
  boxed,
  onReset,
}: {
  narrowed: boolean
  message: React.ReactNode
  boxed: boolean
  onReset: () => void
}) {
  const Icon = narrowed ? SearchX : Inbox
  return (
    <div
      className={cn(
        'flex flex-col items-center gap-3 px-6 py-14 text-center',
        boxed && 'rounded-ui-lg border border-dashed border-ui-line-strong'
      )}
    >
      <Icon aria-hidden="true" className="size-6 stroke-[1.5] text-ui-ink-3" />
      <div className="text-sm text-ui-ink-2">{narrowed ? 'No rows match your search and filters.' : message}</div>
      {narrowed && (
        <Button variant="outline" size="sm" onClick={onReset}>
          Reset search and filters
        </Button>
      )}
    </div>
  )
}

function Pagination({
  page,
  totalPages,
  total,
  pageSize,
  pageSizeOptions,
  onPageChange,
  onPageSizeChange,
}: {
  page: number
  totalPages: number
  total: number
  pageSize: number
  pageSizeOptions: number[]
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}) {
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, total)
  const sizes = [...new Set([...pageSizeOptions, pageSize])].sort((a, b) => a - b)

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-[13px] text-ui-ink-3">
      <div className="flex items-center gap-3">
        <span className="tabular-nums">
          {total === 0 ? 'No rows' : `${start} to ${end} of ${total}`}
        </span>
        <Select
          size="sm"
          label="Rows per page"
          hideLabel
          options={sizes.map((s) => ({ value: String(s), label: `${s} per page` }))}
          value={String(pageSize)}
          onChange={(value) => onPageSizeChange(Number(value))}
          containerClassName="w-32"
        />
      </div>
      <nav aria-label="Pagination" className="flex items-center gap-1">
        <Button variant="ghost" size="sm" aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)} className="w-8 px-0">
          <ChevronLeft />
        </Button>
        {pageRange(page, totalPages).map((p, i) =>
          p === null ? (
            <span key={`gap-${i}`} aria-hidden="true" className="w-6 text-center">
              …
            </span>
          ) : (
            <Button
              key={p}
              variant={p === page ? 'secondary' : 'ghost'}
              size="sm"
              aria-label={`Page ${p}`}
              aria-current={p === page ? 'page' : undefined}
              onClick={() => onPageChange(p)}
              className="min-w-8 px-1.5 tabular-nums"
            >
              {p}
            </Button>
          )
        )}
        <Button variant="ghost" size="sm" aria-label="Next page" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} className="w-8 px-0">
          <ChevronRight />
        </Button>
      </nav>
    </div>
  )
}
