import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'

export type SortDirection = 'asc' | 'desc'

export interface SortState {
  key: string
  direction: SortDirection
}

export interface FilterState {
  [columnKey: string]: string
}

export interface ColumnFilterOption {
  value: string
  label: string
}

export type RowId = string | number

export interface ColumnDef<T> {
  /** Unique key for this column. Also used as the default accessor: `row[key]`. */
  key: string
  header: string
  /** Custom header content. `header` is still used for filters, sorting labels and cards. */
  renderHeader?: () => ReactNode
  /** Custom value getter, used for sorting/filtering/search when the value isn't a direct property. */
  accessor?: (row: T) => unknown
  /** Custom cell renderer. Receives the row and the resolved (accessor'd) value. */
  render?: (row: T, value: unknown) => ReactNode
  sortable?: boolean
  filterable?: boolean
  filterType?: 'text' | 'select'
  filterOptions?: ColumnFilterOption[]
  filterPlaceholder?: string
  align?: 'left' | 'center' | 'right'
  width?: string
  /** Leaves the column out of the table while keeping it searchable and filterable. */
  hidden?: boolean
  className?: string
  headerClassName?: string
}

export type TableVariant = 'bordered' | 'minimal' | 'cards'
export type TableDensity = 'compact' | 'comfortable' | 'spacious'

export interface DataTableOwnProps<T> {
  data: T[]
  columns: ColumnDef<T>[]
  getRowId: (row: T) => RowId
  variant?: TableVariant
  density?: TableDensity
  striped?: boolean
  /** Keeps the header visible while the body scrolls. Needs `maxHeight`. */
  stickyHeader?: boolean
  maxHeight?: number | string

  title?: ReactNode
  description?: ReactNode
  /** Extra controls at the right of the search box. */
  toolbar?: ReactNode

  // Global search
  searchable?: boolean
  searchPlaceholder?: string
  search?: string
  onSearchChange?: (value: string) => void

  // Column sorting
  sort?: SortState | null
  onSortChange?: (sort: SortState | null) => void
  defaultSort?: SortState | null

  // Column filtering
  filters?: FilterState
  onFiltersChange?: (filters: FilterState) => void

  // Row selection
  selectable?: boolean
  selectedIds?: RowId[]
  defaultSelectedIds?: RowId[]
  onSelectionChange?: (ids: RowId[]) => void
  isRowSelectable?: (row: T) => boolean
  /** Shown in place of the toolbar while rows are selected. */
  bulkActions?: (ids: RowId[], clear: () => void) => ReactNode

  // Pagination
  /** `false` shows every row and hides the pagination bar. */
  paginated?: boolean
  page?: number
  onPageChange?: (page: number) => void
  pageSize?: number
  defaultPageSize?: number
  onPageSizeChange?: (pageSize: number) => void
  pageSizeOptions?: number[]

  /**
   * When true, `data` is assumed to already be the current page's filtered + sorted rows
   * (fetched from a server). The table stops doing any local processing and instead
   * calls onSearchChange / onSortChange / onFiltersChange / onPageChange so the caller
   * can refetch. `totalCount` is then required to render pagination correctly.
   */
  serverSide?: boolean
  totalCount?: number
  isLoading?: boolean

  emptyMessage?: ReactNode
  /** Replaces the whole empty state. */
  emptyState?: ReactNode
  onRowClick?: (row: T) => void
  rowActions?: (row: T) => ReactNode
  rowClassName?: string | ((row: T, index: number) => string | undefined)
  tableClassName?: string
}

export interface DataTableProps<T>
  extends DataTableOwnProps<T>,
    Omit<HTMLAttributes<HTMLDivElement>, keyof DataTableOwnProps<T>>,
    RefAttributes<HTMLDivElement> {}
