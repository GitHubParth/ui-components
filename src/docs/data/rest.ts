import type { AvatarColor, AvatarShape, AvatarSize, AvatarStatus, ProfileAvatarOwnProps } from '../../components/media/ProfileAvatar'
import type { DeleteModalOwnProps } from '../../components/modals/DeleteModal'
import type { DialogModalOwnProps } from '../../components/modals/DialogModal'
import type { InfoModalItem, InfoModalOwnProps } from '../../components/modals/InfoModal'
import type { ModalOwnProps, ModalSize } from '../../components/modals/Modal'
import type { ColumnDef, DataTableOwnProps, SortState, TableDensity, TableVariant } from '../../components/table/types'
import type { Complete, ComponentDoc, PropDoc, PropDocs } from './types.ts'

const cls = (part: string): PropDoc => ({ type: 'string', description: `Classes for ${part}.` })

// Modal ----------------------------------------------------------------------
const modal = {
  isOpen: { type: 'boolean', required: true, description: 'Whether the dialog is showing.' },
  onClose: { type: '() => void', required: true, description: 'Runs on every way out: Esc, the backdrop and the close button. Set `isOpen` to false here.' },
  onAfterClose: { type: '() => void', description: 'Runs once the closing animation is over. A good place to reset a form.' },
  title: { type: 'ReactNode', description: 'Heading. Also names the dialog for screen readers.' },
  description: { type: 'ReactNode', description: 'Text under the heading.' },
  icon: { type: 'ReactNode', description: 'Placed to the left of the heading.' },
  children: { type: 'ReactNode', description: 'Body. Scrolls by itself when it is taller than the screen.' },
  footer: { type: 'ReactNode', description: 'Bar at the bottom, usually buttons. Stays in view while the body scrolls.' },
} satisfies PropDocs
const modalBehavior = {
  size: {
    type: 'ModalSize',
    default: "'md'",
    description: 'Greatest width. Always shrinks to fit small screens.',
    values: { sm: '448px. Confirmations.', md: '512px. Short forms.', lg: '672px. Longer forms.', xl: '896px. Tables and previews.', full: 'Fills the screen, less a margin.' } satisfies Record<ModalSize, string>,
  },
  position: {
    type: 'string',
    default: "'center'",
    description: 'Vertical placement.',
    values: { center: 'Middle of the screen.', top: 'Near the top. Steadier when the content changes height.' } satisfies Record<NonNullable<ModalOwnProps['position']>, string>,
  },
  showCloseButton: { type: 'boolean', default: 'true', description: 'Shows the close button in the corner.' },
  closeOnOutsideClick: { type: 'boolean', default: 'true', description: 'Closes when the backdrop is clicked. Turn off when unsaved work could be lost.' },
  closeOnEsc: { type: 'boolean', default: 'true', description: 'Closes on Esc.' },
  initialFocusRef: { type: 'RefObject<HTMLElement>', description: 'Element to focus on open. By default the first form field, or the dialog itself when it has none.' },
} satisfies PropDocs
const modalStyle = {
  overlayClassName: cls('the backdrop'),
  headerClassName: cls('the heading area'),
  bodyClassName: cls('the scrolling body'),
  footerClassName: cls('the bottom bar'),
} satisfies PropDocs

const confirmDoc: PropDoc = {
  type: '() => void | Promise<unknown>',
  required: true,
  description: 'Runs when confirmed. Return a promise and the button shows its own loading state. Closing the dialog is up to you.',
}
const dialog = {
  title: { type: 'ReactNode', required: true, description: 'The question being asked.' },
  onConfirm: confirmDoc,
  iconType: {
    type: 'string',
    default: "'custom'",
    description: 'Icon and color of the dialog. `danger` also turns the confirm button red.',
    values: { success: 'Green checkmark.', warning: 'Amber triangle.', info: 'Blue information sign.', danger: 'Red shield.', custom: 'Blue question mark, or your own `icon`.' } satisfies Record<NonNullable<DialogModalOwnProps['iconType']>, string>,
  },
  icon: { type: 'ReactNode', description: 'Replaces the icon but keeps the color. `null` removes it.' },
  confirmText: { type: 'ReactNode', default: "'Confirm'", description: 'Confirm button label. Name the action: "Publish", not "OK".' },
  cancelText: { type: 'ReactNode', default: "'Cancel'", description: 'Cancel button label.' },
  confirmVariant: { type: 'ButtonVariant', default: "'primary'", description: 'Any Button variant.' },
  confirmDisabled: { type: 'boolean', default: 'false', description: 'Locks the confirm button, for example until a box is ticked.' },
  isLoading: { type: 'boolean', default: 'false', description: 'Loading state you control. The dialog cannot be dismissed while it is on.' },
} satisfies PropDocs
const deleteDialog = {
  onConfirm: confirmDoc,
  title: { type: 'ReactNode', default: "'Delete this item?'", description: 'The question being asked.' },
  message: { type: 'ReactNode', default: 'a permanent-deletion warning', description: 'What will happen. Say what else goes with it.' },
  itemName: { type: 'ReactNode', description: 'Name of the thing being deleted, on its own line.' },
  requiredConfirmationText: { type: 'string', description: 'Text the user must type before the delete button unlocks. Keep it for actions that cannot be undone.' },
  confirmText: { type: 'ReactNode', default: "'Delete'", description: 'Delete button label.' },
  cancelText: { type: 'ReactNode', default: "'Cancel'", description: 'Cancel button label.' },
  isDeleting: { type: 'boolean', default: 'false', description: 'Loading state you control. The dialog cannot be dismissed while it is on.' },
} satisfies PropDocs
const info = {
  title: { type: 'ReactNode', required: true, description: 'Heading.' },
  subtitle: { type: 'ReactNode', description: 'Text under the heading.' },
  badge: { type: 'ReactNode', description: 'Sits beside the heading, for example a status.' },
  items: { type: 'InfoModalItem[]', description: 'Rows of label and value. See the shape below.' },
  closeButtonText: { type: 'ReactNode', default: "'Done'", description: 'Label of the footer button.' },
} satisfies PropDocs
const infoItem = {
  label: { type: 'ReactNode', required: true, description: 'Name of the detail.' },
  value: { type: 'ReactNode', required: true, description: 'The detail itself.' },
  icon: { type: 'ReactNode', description: 'Icon before the label.' },
  copyable: { type: 'boolean | string', description: 'Adds a copy button. Pass a string when `value` is not plain text.' },
} satisfies PropDocs

// Avatar ---------------------------------------------------------------------
const avatar = {
  src: { type: 'string', description: 'Image address. If it fails to load, the initials show instead.' },
  name: { type: 'string', description: 'Person’s name. Gives the initials, and the alt text when `alt` is not set.' },
  alt: { type: 'string', default: 'name', description: 'Alt text.' },
  fallbackIcon: { type: 'ReactNode', default: '<User />', description: 'Shown when there is no image and no name.' },
  size: {
    type: 'AvatarSize | number',
    default: "'md'",
    description: 'A named size, or any number of pixels.',
    values: { xs: '24px', sm: '32px', md: '40px', lg: '56px', xl: '80px', '2xl': '112px' } satisfies Record<AvatarSize, string>,
  },
  shape: {
    type: 'AvatarShape',
    default: "'circle'",
    description: 'Outline.',
    values: { circle: 'Round. People.', rounded: 'Rounded square. Teams and companies.', squircle: 'Softer square that scales with the size.', square: 'Sharp corners.' } satisfies Record<AvatarShape, string>,
  },
  color: {
    type: 'AvatarColor',
    default: "'neutral'",
    description: 'Tint behind the initials.',
    values: { neutral: 'Gray.', auto: 'Picked from the name, so each person always gets the same one.', blue: 'Blue.', sky: 'Sky blue.', emerald: 'Green.', amber: 'Amber.', rose: 'Red.' } satisfies Record<AvatarColor, string>,
  },
  ring: { type: 'boolean', default: 'false', description: 'Outline in the surface color. Use it when avatars overlap.' },
  showStatus: { type: 'boolean', default: 'false', description: 'Shows the status dot.' },
  status: {
    type: 'AvatarStatus',
    default: "'online'",
    description: 'Color and label of the dot. Needs `showStatus`.',
    values: { online: 'Green.', away: 'Amber.', busy: 'Red.', offline: 'Gray.' } satisfies Record<AvatarStatus, string>,
  },
  isEditable: { type: 'boolean', default: 'false', description: 'Shows a camera overlay on hover and keyboard focus.' },
  onEditClick: { type: '(event) => void', description: 'Runs when the overlay is clicked.' },
  editLabel: { type: 'string', default: "'Change photo'", description: 'Accessible name of the overlay button.' },
  imgProps: { type: 'ImgHTMLAttributes', description: 'Extra attributes for the inner `<img>`, such as `loading` or `srcSet`.' },
} satisfies PropDocs

// DataTable ------------------------------------------------------------------
const tableData = {
  data: { type: 'T[]', required: true, description: 'The rows.' },
  columns: { type: 'ColumnDef<T>[]', required: true, description: 'The columns. See the ColumnDef shape below.' },
  getRowId: { type: '(row: T) => string | number', required: true, description: 'Unique id for a row.' },
  isLoading: { type: 'boolean', default: 'false', description: 'Skeleton rows on first load. After that, a progress line over the current rows.' },
  emptyMessage: { type: 'ReactNode', default: "'Nothing here yet.'", description: 'Shown when `data` is empty. A search with no results has its own message and a reset button.' },
  emptyState: { type: 'ReactNode', description: 'Replaces the whole empty area.' },
} satisfies PropDocs
const tableLook = {
  variant: {
    type: 'TableVariant',
    default: "'bordered'",
    description: 'Layout.',
    values: { bordered: 'Table inside a bordered card.', minimal: 'Table with row lines only. Sits directly on the page.', cards: 'One card per row in a responsive grid.' } satisfies Record<TableVariant, string>,
  },
  density: {
    type: 'TableDensity',
    default: "'comfortable'",
    description: 'Row height.',
    values: { compact: 'Tight. Long lists and logs.', comfortable: 'The everyday setting.', spacious: 'Loose. Rows with avatars or two lines.' } satisfies Record<TableDensity, string>,
  },
  striped: { type: 'boolean', default: 'false', description: 'Shades every other row.' },
  maxHeight: { type: 'number | string', description: 'Height at which the rows start to scroll.' },
  stickyHeader: { type: 'boolean', default: 'false', description: 'Keeps the header in view while scrolling. Needs `maxHeight`.' },
  title: { type: 'ReactNode', description: 'Heading above the table.' },
  description: { type: 'ReactNode', description: 'Text under the heading.' },
  toolbar: { type: 'ReactNode', description: 'Your own controls, at the right of the search row.' },
  rowClassName: { type: 'string | (row, index) => string', description: 'Classes for each row or card.' },
  tableClassName: cls('the `<table>` element'),
} satisfies PropDocs
const tableSearch = {
  searchable: { type: 'boolean', default: 'true', description: 'Shows the search box, which looks through every column.' },
  searchPlaceholder: { type: 'string', default: "'Search'", description: 'Hint in the search box.' },
  search: { type: 'string', description: 'Search text, when you control it.' },
  onSearchChange: { type: '(value: string) => void', description: 'Runs as the user types.' },
  sort: { type: 'SortState | null', description: 'Sorted column and direction, when you control it. `null` is unsorted.' },
  defaultSort: { type: 'SortState | null', default: 'null', description: 'Starting sort, when the table manages itself.' },
  onSortChange: { type: '(sort: SortState | null) => void', description: 'Runs on a header click. Each click goes ascending, descending, unsorted.' },
  filters: { type: 'Record<string, string>', description: 'Filter value per column key, when you control it.' },
  onFiltersChange: { type: '(filters) => void', description: 'Runs when a column filter changes.' },
} satisfies PropDocs
const tableRows = {
  selectable: { type: 'boolean', default: 'false', description: 'Adds a checkbox to every row and one to the header.' },
  selectedIds: { type: '(string | number)[]', description: 'Selected row ids, when you control it.' },
  defaultSelectedIds: { type: '(string | number)[]', default: '[]', description: 'Starting selection, when the table manages itself.' },
  onSelectionChange: { type: '(ids) => void', description: 'Runs when the selection changes. It is kept across pages.' },
  isRowSelectable: { type: '(row: T) => boolean', description: 'Return false to lock the checkbox of a row.' },
  bulkActions: { type: '(ids, clear) => ReactNode', description: 'Buttons shown in place of the toolbar while rows are selected.' },
  rowActions: { type: '(row: T) => ReactNode', description: 'Buttons at the end of each row.' },
  onRowClick: { type: '(row: T) => void', description: 'Runs when a row is clicked, or Enter is pressed on it. Buttons inside the row are left alone.' },
} satisfies PropDocs
const tablePages = {
  paginated: { type: 'boolean', default: 'true', description: 'Turn off to show every row.' },
  page: { type: 'number', description: 'Current page from 1, when you control it.' },
  onPageChange: { type: '(page: number) => void', description: 'Runs when the page changes. Searching, sorting and filtering return to page 1.' },
  pageSize: { type: 'number', description: 'Rows per page, when you control it.' },
  defaultPageSize: { type: 'number', default: '10', description: 'Starting rows per page. Without it, the second entry of `pageSizeOptions` is used.' },
  onPageSizeChange: { type: '(size: number) => void', description: 'Runs when rows per page changes.' },
  pageSizeOptions: { type: 'number[]', default: '[5, 10, 25, 50]', description: 'Choices for rows per page.' },
  serverSide: { type: 'boolean', default: 'false', description: 'Tells the table that `data` is already the searched, sorted page. It then only reports changes.' },
  totalCount: { type: 'number', description: 'Rows on the server in total. Required with `serverSide`.' },
} satisfies PropDocs
const column = {
  key: { type: 'string', required: true, description: 'Unique key. Also the property read from the row, unless `accessor` is set.' },
  header: { type: 'string', required: true, description: 'Column name.' },
  renderHeader: { type: '() => ReactNode', description: 'Draws the header cell yourself.' },
  accessor: { type: '(row: T) => unknown', description: 'Value used for sorting, searching and filtering, when it is not a plain property.' },
  render: { type: '(row: T, value: unknown) => ReactNode', description: 'Draws the cell yourself.' },
  sortable: { type: 'boolean', description: 'Makes the header clickable to sort.' },
  filterable: { type: 'boolean', description: 'Adds a filter for this column to the toolbar.' },
  filterType: {
    type: 'string',
    default: "'text'",
    description: 'Kind of filter.',
    values: { text: 'Text box. Matches part of the value.', select: 'List of `filterOptions`. Matches the whole value.' } satisfies Record<NonNullable<ColumnDef<unknown>['filterType']>, string>,
  },
  filterOptions: { type: '{ value: string; label: string }[]', description: "Choices for `filterType: 'select'`." },
  filterPlaceholder: { type: 'string', description: 'Text shown while the filter is empty.' },
  align: { type: 'string', default: "'left'", description: 'Text alignment.', values: { left: 'Text.', center: 'Icons and short states.', right: 'Numbers.' } satisfies Record<NonNullable<ColumnDef<unknown>['align']>, string> },
  width: { type: 'string', description: "CSS width, e.g. `'12rem'` or `'30%'`." },
  hidden: { type: 'boolean', description: 'Leaves the column out but keeps it searchable and filterable.' },
  className: cls('the cells'),
  headerClassName: cls('the header cell'),
} satisfies PropDocs
const sortState = {
  key: { type: 'string', required: true, description: 'Key of the sorted column.' },
  direction: { type: 'string', required: true, description: 'Order.', values: { asc: 'Smallest or A first.', desc: 'Largest or Z first.' } satisfies Record<SortState['direction'], string> },
} satisfies PropDocs

export const restChecks: [
  Complete<ModalOwnProps, typeof modal & typeof modalBehavior & typeof modalStyle>,
  Complete<DialogModalOwnProps, typeof dialog>,
  Complete<DeleteModalOwnProps, typeof deleteDialog>,
  Complete<InfoModalOwnProps, typeof info>,
  Complete<InfoModalItem, typeof infoItem>,
  Complete<ProfileAvatarOwnProps, typeof avatar>,
  Complete<DataTableOwnProps<unknown>, typeof tableData & typeof tableLook & typeof tableSearch & typeof tableRows & typeof tablePages>,
  Complete<ColumnDef<unknown>, typeof column>,
  Complete<SortState, typeof sortState>,
] = [true, true, true, true, true, true, true, true, true]

const without = (props: PropDocs, ...keys: string[]): PropDocs =>
  Object.fromEntries(Object.entries(props).filter(([key]) => !keys.includes(key)))

const fromModal = (...own: string[]) => ({
  title: 'From Modal',
  description: 'Everything Modal accepts works here too.',
  props: without({ ...modal, ...modalBehavior, ...modalStyle }, ...own),
})
const modalNative = { element: 'div', receives: 'the dialog panel' } as const
const modalKeys: [string, string][] = [
  ['Tab', 'Moves through the dialog and stays inside it.'],
  ['Esc', 'Closes the dialog, unless `closeOnEsc` is off. Focus returns to where it was.'],
]

export const restDocs: ComponentDoc[] = [
  {
    slug: 'modal',
    name: 'Modal',
    category: 'Dialogs',
    summary: 'A dialog over the page, for a short task that needs full attention.',
    usage: 'The base for the other three. Use DialogModal for a yes/no question, DeleteModal for deletions and InfoModal for read-only details.',
    groups: [{ title: 'Main props', props: modal }, { title: 'Behavior', props: modalBehavior }, { title: 'Styling', props: modalStyle }],
    native: modalNative,
    examples: [
      { id: 'form', title: 'With a form', description: 'The first field is focused on open. Menus inside are never cut off by the dialog.' },
      { id: 'scroll', title: 'Long content', description: 'The body scrolls while the heading and footer stay put.' },
    ],
    keyboard: modalKeys,
  },
  {
    slug: 'dialog-modal',
    name: 'DialogModal',
    category: 'Dialogs',
    summary: 'Asks the user to confirm or cancel.',
    usage: 'For actions with consequences that can still be undone. For deletions use DeleteModal.',
    groups: [{ title: 'Main props', props: dialog }, fromModal('title', 'icon')],
    native: modalNative,
    examples: [
      { id: 'types', title: 'Icon types', description: 'Five looks to match the message.' },
      { id: 'async', title: 'Async confirm', description: 'Return a promise from `onConfirm`. The button shows progress by itself.' },
    ],
    keyboard: modalKeys,
  },
  {
    slug: 'delete-modal',
    name: 'DeleteModal',
    category: 'Dialogs',
    summary: 'Confirms a deletion, optionally by typing a phrase first.',
    usage: 'Set `itemName` so the user can check what they are about to lose.',
    groups: [{ title: 'Main props', props: deleteDialog }, fromModal('title')],
    native: modalNative,
    examples: [
      { id: 'basic', title: 'Simple', description: 'Name the item and explain the consequence.' },
      { id: 'typed', title: 'Typed confirmation', description: 'The button stays locked until the phrase matches. Enter confirms.' },
    ],
    keyboard: [...modalKeys, ['Enter', 'Deletes, once the typed phrase matches.']],
  },
  {
    slug: 'info-modal',
    name: 'InfoModal',
    category: 'Dialogs',
    summary: 'Shows read-only details as a list of labels and values.',
    usage: 'For a quick look at a record without leaving the page.',
    groups: [{ title: 'Main props', props: info }, fromModal('title')],
    native: modalNative,
    types: [{ title: 'InfoModalItem', props: infoItem }],
    examples: [{ id: 'basic', title: 'Record details', description: 'Values can be any element. `copyable` adds a copy button.' }],
    keyboard: modalKeys,
  },
  {
    slug: 'profile-avatar',
    name: 'ProfileAvatar',
    category: 'Display',
    summary: 'A person’s photo, falling back to initials and then to an icon.',
    usage: 'Always pass `name`, even with an image. It is the alt text and the fallback.',
    groups: [{ title: 'Main props', props: avatar }],
    native: { element: 'span', receives: 'the outer `<span>`' },
    examples: [
      { id: 'fallbacks', title: 'Image, initials, icon', description: 'What shows when the image or name is missing.' },
      { id: 'status', title: 'Status', description: 'Four states, each with a label for screen readers.' },
      { id: 'sizes', title: 'Sizes and shapes', description: 'Six named sizes, or any number of pixels.' },
      { id: 'stack', title: 'Stack', description: 'Overlap them with `ring` and a negative margin.' },
      { id: 'editable', title: 'Editable', description: 'Hover or focus to change the photo.' },
    ],
  },
  {
    slug: 'data-table',
    name: 'DataTable',
    category: 'Display',
    summary: 'Search, sort, filter, select and page through rows, in the browser or on a server.',
    usage: 'Pass an array and columns and it does the rest. Every piece of state can also be controlled from outside.',
    groups: [
      { title: 'Data', props: tableData },
      { title: 'Appearance', props: tableLook },
      { title: 'Search, sort and filter', props: tableSearch },
      { title: 'Rows', props: tableRows },
      { title: 'Pagination and server mode', props: tablePages },
    ],
    native: { element: 'div', receives: 'the outer `<div>`' },
    types: [{ title: 'ColumnDef', props: column }, { title: 'SortState', props: sortState }],
    examples: [
      { id: 'basic', title: 'Search, sort and filter', description: 'Everything here runs in the browser.' },
      { id: 'selection', title: 'Selection and bulk actions', description: 'The toolbar turns into bulk actions while rows are selected.' },
      { id: 'cards', title: 'Cards', description: 'The same data and columns with `variant="cards"`.' },
      { id: 'server', title: 'Server mode', description: 'The table reports changes and you fetch. The server here is simulated.' },
      { id: 'scroll', title: 'Compact with a fixed header', description: '`density`, `maxHeight` and `stickyHeader` for long lists.' },
    ],
    keyboard: [
      ['Enter', 'Sorts from a focused header, or opens a focused row when `onRowClick` is set.'],
      ['Space', 'Toggles a focused row checkbox.'],
    ],
  },
  {
    slug: 'formik',
    name: 'Formik fields',
    category: 'Forms',
    summary: 'Every input, already connected to a Formik field by name.',
    usage: 'Install `formik` and import these from `@thepadhiar/ui-components/formik`. Each wrapper takes the same props as the input it wraps, plus `name`. Formik supplies the value and the error, so leave `value` and `checked` out.',
    groups: [
      {
        title: 'Main props',
        description: 'Added to the props of the wrapped input.',
        props: {
          name: { type: 'string', required: true, description: 'Key in `initialValues`. Nested paths such as `address.city` work.' },
          onChange: { type: 'same as the input', description: 'Optional. Runs after Formik has been updated.' },
          error: { type: 'ReactNode', description: 'Optional. Shown when Formik has no error of its own, for example one from your server.' },
        },
      },
      {
        title: 'Wrappers',
        description: 'The type is what Formik stores.',
        props: {
          FormikTextInput: { type: 'string', description: 'Wraps TextInput. Checked on blur.' },
          FormikTextArea: { type: 'string', description: 'Wraps TextArea. Checked on blur.' },
          FormikSelect: { type: 'string', description: 'Wraps Select. Checked on change and when the list closes.' },
          FormikMultiSelect: { type: 'string[]', description: 'Wraps MultiSelect. Checked on change and when the list closes.' },
          FormikCheckbox: { type: 'boolean', description: 'Wraps Checkbox.' },
          FormikSwitch: { type: 'boolean', description: 'Wraps Switch.' },
          FormikDatePicker: { type: 'string', description: 'Wraps DatePicker. Stores `YYYY-MM-DD`.' },
          FormikTimePicker: { type: 'string', description: 'Wraps TimePicker. Stores 24-hour `HH:mm`.' },
          FormikColorPicker: { type: 'string', description: 'Wraps ColorPicker. Stores a hex string.' },
          FormikFileUpload: { type: 'File[]', description: 'Wraps FileUpload.' },
        },
      },
    ],
    examples: [{ id: 'form', title: 'A complete form', description: 'Submit it empty to see the errors.' }],
  },
]
