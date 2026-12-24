import type { FieldProps, ControlProps } from '../../components/internal/fieldStyles'
import type { BaseOption } from '../../components/internal/OptionList'
import type { ToggleProps } from '../../components/internal/ToggleField'
import type { CheckboxOwnProps } from '../../components/inputs/Checkbox'
import type { ColorPickerOwnProps } from '../../components/inputs/ColorPicker'
import type { DatePickerOwnProps, DatePreset } from '../../components/inputs/DatePicker'
import type { FileRejection, FileUploadOwnProps } from '../../components/inputs/FileUpload'
import type { MultiSelectOption, MultiSelectOwnProps } from '../../components/inputs/MultiSelect'
import type { SelectOwnProps } from '../../components/inputs/Select'
import type { SwitchOwnProps } from '../../components/inputs/Switch'
import type { TextAreaOwnProps } from '../../components/inputs/TextArea'
import type { TextInputOwnProps } from '../../components/inputs/TextInput'
import type { TimePickerOwnProps } from '../../components/inputs/TimePicker'
import { controlDocs, fieldGroup, openDocs, stylingGroup } from './shared.ts'
import type { Complete, ComponentDoc, PropDoc, PropDocs } from './types.ts'

type Own<T> = Omit<T, keyof FieldProps | keyof ControlProps>

const cls = (part: string): PropDoc => ({ type: 'string', description: `Classes for ${part}.` })
const nameDoc = (what: string): PropDoc => ({ type: 'string', description: `Key used when a native form is submitted. ${what}` })
const placeholder = (def: string): PropDoc => ({ type: 'string', default: `'${def}'`, description: 'Text shown while nothing is chosen.' })
const clearable = (def: string): PropDoc => ({ type: 'boolean', default: def, description: 'Shows a clear button once there is a value.' })
const { open, onOpenChange } = openDocs

// TextInput ------------------------------------------------------------------
const textInput = {
  leftIcon: { type: 'ReactNode', description: 'Icon at the start of the field.' },
  rightIcon: { type: 'ReactNode', description: 'Icon at the end. Not shown on password fields, which use that spot for the show/hide button.' },
  prefix: { type: 'ReactNode', description: 'Fixed text before the value, such as `https://`. Not part of the value.' },
  suffix: { type: 'ReactNode', description: 'Fixed text after the value, such as `USD`. Not part of the value.' },
  clearable: clearable('false'),
  onClear: { type: '() => void', description: 'Runs when the clear button is pressed. Without it, `onChange` fires with an empty value.' },
  isLoading: { type: 'boolean', default: 'false', description: 'Shows a spinner at the end, for example while checking a username.' },
  htmlSize: { type: 'number', description: 'The native `size` attribute (width in characters), since `size` sets the height here.' },
} satisfies PropDocs
const textInputStyle = { inputClassName: cls('the field box. Same as `className`') } satisfies PropDocs

// TextArea -------------------------------------------------------------------
const textArea = {
  showCount: { type: 'boolean', default: 'false', description: 'Shows a character count. It turns amber at 90% of `maxLength`.' },
  maxLength: { type: 'number', description: 'Most characters allowed. Typing stops there.' },
  autoResize: { type: 'boolean', default: 'false', description: 'Grows with the text instead of scrolling.' },
  maxRows: { type: 'number', description: 'With `autoResize`, the height in lines at which it starts to scroll.' },
  resize: {
    type: 'string',
    default: "'vertical'",
    description: "Which way the user can drag the corner. Defaults to `'none'` with `autoResize`.",
    values: { none: 'Fixed size.', vertical: 'Taller or shorter.', horizontal: 'Wider or narrower.', both: 'Any direction.' } satisfies Record<NonNullable<TextAreaOwnProps['resize']>, string>,
  },
} satisfies PropDocs
const textAreaStyle = { textareaClassName: cls('the textarea. Same as `className`') } satisfies PropDocs

// Select ---------------------------------------------------------------------
const select = {
  options: { type: 'SelectOption[]', required: true, description: 'The choices. See the SelectOption shape below.' },
  value: { type: 'string', description: "The chosen option's `value`, when you control it. `''` means nothing is chosen." },
  defaultValue: { type: 'string', default: "''", description: 'Starting choice, when you let the component manage itself.' },
  onChange: { type: '(value: string, option?: SelectOption) => void', description: "Runs when the choice changes. `value` is `''` after clearing." },
  placeholder: placeholder('Select an option'),
  leftIcon: { type: 'ReactNode', description: "Icon at the start. The chosen option's own icon takes its place." },
  clearable: clearable('false'),
  name: nameDoc('Submits `value`.'),
} satisfies PropDocs
const selectMenu = {
  searchable: { type: 'boolean', default: 'false', description: 'Adds a search box. Worth it from about eight options.' },
  searchPlaceholder: { type: 'string', default: "'Search'", description: 'Hint inside the search box.' },
  onSearchChange: { type: '(query: string) => void', description: 'Runs as the user types. Use it with `isLoading` to fetch options.' },
  filterOption: { type: '(option, query) => boolean', description: 'Your own match rule. By default the label and description are searched.' },
  isLoading: { type: 'boolean', default: 'false', description: 'Shows a spinner in place of the options.' },
  emptyMessage: { type: 'ReactNode', default: "'No options found'", description: 'Shown when nothing matches.' },
  renderOption: { type: '(option, { selected, active }) => ReactNode', description: 'Draws a row yourself. `active` is the row under the pointer or keyboard.' },
  renderValue: { type: '(option) => ReactNode', description: 'Draws the chosen option in the closed field.' },
  maxMenuHeight: { type: 'number', default: '280', description: 'Height in pixels before the list scrolls.' },
  open,
  onOpenChange,
} satisfies PropDocs
const menuStyle = {
  buttonClassName: cls('the closed field. Same as `className`'),
  menuClassName: cls('the popup'),
} satisfies PropDocs

const option = {
  value: { type: 'string', required: true, description: 'Unique value passed to `onChange`.' },
  label: { type: 'string', required: true, description: 'Text shown and searched.' },
  description: { type: 'string', description: 'Second line under the label.' },
  icon: { type: 'ReactNode', description: 'Icon before the label.' },
  badge: { type: 'ReactNode', description: 'Short text at the right edge of the row.' },
  group: { type: 'string', description: 'Options with the same group are listed under that heading.' },
  disabled: { type: 'boolean', description: 'Visible but not selectable.' },
} satisfies PropDocs

// MultiSelect ----------------------------------------------------------------
const multiSelect = {
  options: { type: 'MultiSelectOption[]', required: true, description: 'The choices. See the MultiSelectOption shape below.' },
  value: { type: 'string[]', description: 'Chosen values, when you control it.' },
  defaultValue: { type: 'string[]', default: '[]', description: 'Starting choices, when you let the component manage itself.' },
  onChange: { type: '(value: string[], options: MultiSelectOption[]) => void', description: 'Runs whenever a choice is added or removed.' },
  placeholder: placeholder('Select options'),
  leftIcon: { type: 'ReactNode', description: 'Icon at the start of the field.' },
  clearable: clearable('true'),
  maxVisibleTags: { type: 'number', default: '3', description: 'Tags shown before the rest collapse into "+N more".' },
  maxSelected: { type: 'number', description: 'Most options that can be chosen. The others lock once it is reached.' },
  showSelectAll: { type: 'boolean', default: 'true', description: 'Shows "Select all" above the list. Off by default when `maxSelected` is set.' },
  renderTag: { type: '(option, remove) => ReactNode', description: 'Draws a chosen tag yourself. Call `remove()` to take it off.' },
  name: nameDoc('Submits one entry per chosen value.'),
} satisfies PropDocs
const { renderValue: _renderValue, searchable: _searchable, ...selectMenuRest } = selectMenu
void _renderValue
void _searchable
const multiSelectMenu = {
  searchable: { type: 'boolean', default: 'true', description: 'Adds a search box.' },
  ...selectMenuRest,
} satisfies PropDocs
const multiSelectStyle = { ...menuStyle, tagClassName: cls('each chosen tag') } satisfies PropDocs
const multiOption = {
  ...option,
  badgeColor: { type: 'string', description: 'Any CSS color. Draws a dot on the chosen tag.' },
} satisfies PropDocs

// Checkbox and Switch --------------------------------------------------------
const toggle = {
  description: { type: 'ReactNode', description: 'Second line under the label. Clicking it toggles too.' },
  size: {
    type: 'FieldSize',
    default: "'md'",
    description: 'Size of the control and its label.',
    values: { sm: 'Tables and dense lists.', md: 'Forms.', lg: 'Touch screens.' },
  },
  variant: {
    type: 'string',
    default: "'default'",
    description: 'Surface around the control.',
    values: { default: 'No surface.', card: 'A bordered card that turns blue when on. The whole card is clickable.' } satisfies Record<NonNullable<ToggleProps['variant']>, string>,
  },
} satisfies PropDocs
const labelPosition = (def: string) => ({
  labelPosition: {
    type: 'string',
    default: def,
    description: 'Which side of the control the label is on.',
    values: { left: 'Label first, control at the far edge.', right: 'Control first, label right after it.' },
  },
})
const checkbox = {
  checked: { type: 'boolean', description: 'Whether it is ticked, when you control it.' },
  defaultChecked: { type: 'boolean', default: 'false', description: 'Starting state, when you let the component manage itself.' },
  onChange: { type: '(checked: boolean, event: ChangeEvent) => void', description: 'Runs when toggled. The first argument is the new state.' },
  indeterminate: { type: 'boolean', default: 'false', description: 'Shows a dash for "some of them". Visual only: `checked` still holds the real value.' },
  ...toggle,
  ...labelPosition("'right'"),
} satisfies PropDocs
const checkboxStyle = { checkboxClassName: cls('the box. Same as `className`') } satisfies PropDocs
const switchProps = {
  checked: { type: 'boolean', description: 'Whether it is on, when you control it.' },
  defaultChecked: { type: 'boolean', default: 'false', description: 'Starting state, when you let the component manage itself.' },
  onChange: { type: '(checked: boolean) => void', description: 'Runs when toggled, with the new state.' },
  ...toggle,
  ...labelPosition("'left'"),
  isLoading: { type: 'boolean', default: 'false', description: 'Shows a spinner in the thumb and blocks changes while you save.' },
  checkedIcon: { type: 'ReactNode', description: 'Icon in the thumb when on.' },
  uncheckedIcon: { type: 'ReactNode', description: 'Icon in the thumb when off.' },
  name: nameDoc('Submits `value` while on, nothing while off.'),
  value: { type: 'string', default: "'on'", description: 'Submitted with `name` while on.' },
} satisfies PropDocs
const switchStyle = {
  switchClassName: cls('the track. Same as `className`'),
  thumbClassName: cls('the round thumb'),
} satisfies PropDocs

// DatePicker -----------------------------------------------------------------
const datePicker = {
  value: { type: 'string', description: "Chosen date as `YYYY-MM-DD`, when you control it. `''` means empty." },
  defaultValue: { type: 'string', default: "''", description: 'Starting date, when you let the component manage itself.' },
  onChange: { type: '(date: string) => void', description: "Runs with `YYYY-MM-DD`, or `''` after clearing." },
  placeholder: placeholder('Pick a date'),
  leftIcon: { type: 'ReactNode', default: '<Calendar />', description: 'Icon at the start of the field.' },
  minDate: { type: 'string', description: 'Earliest date allowed, `YYYY-MM-DD`.' },
  maxDate: { type: 'string', description: 'Latest date allowed, `YYYY-MM-DD`.' },
  isDateDisabled: { type: '(date: string) => boolean', description: 'Blocks further days, such as weekends. Receives `YYYY-MM-DD`.' },
  locale: { type: 'string', default: "the browser's", description: "Language of month and day names, e.g. `'en-GB'` or `'de'`." },
  displayFormat: { type: 'Intl.DateTimeFormatOptions', default: "{ dateStyle: 'medium' }", description: 'How the date reads in the field. The value stays `YYYY-MM-DD`.' },
  weekStartsOn: {
    type: 'number',
    default: '0',
    description: 'First column of the calendar.',
    values: { 0: 'Sunday', 1: 'Monday', 2: 'Tuesday', 3: 'Wednesday', 4: 'Thursday', 5: 'Friday', 6: 'Saturday' } satisfies Record<NonNullable<DatePickerOwnProps['weekStartsOn']>, string>,
  },
  presets: { type: 'DatePreset[] | false', default: 'Today, Tomorrow, In a week', description: 'Shortcut buttons under the calendar. `false` hides them.' },
  clearable: clearable('true'),
  closeOnSelect: { type: 'boolean', default: 'true', description: 'Closes the calendar once a day is picked.' },
  name: nameDoc('Submits `YYYY-MM-DD`.'),
  open,
  onOpenChange,
} satisfies PropDocs
const pickerStyle = {
  inputClassName: cls('the closed field. Same as `className`'),
  menuClassName: cls('the popup'),
} satisfies PropDocs
const preset = {
  label: { type: 'string', required: true, description: 'Button text.' },
  value: { type: 'string | (() => string)', required: true, description: 'A `YYYY-MM-DD` date, or a function that returns one, for dates relative to today.' },
} satisfies PropDocs

// TimePicker -----------------------------------------------------------------
const timePicker = {
  value: { type: 'string', description: "Chosen time as 24-hour `HH:mm`, when you control it. `''` means empty." },
  defaultValue: { type: 'string', default: "''", description: 'Starting time, when you let the component manage itself.' },
  onChange: { type: '(time: string) => void', description: "Runs with 24-hour `HH:mm`, or `''` after clearing." },
  placeholder: placeholder('Pick a time'),
  leftIcon: { type: 'ReactNode', default: '<Clock />', description: 'Icon at the start of the field.' },
  use12Hours: { type: 'boolean', default: 'true', description: 'Shows AM/PM. The value is 24-hour either way.' },
  minuteStep: { type: 'number', default: '5', description: 'Gap between the minutes on offer, 1 to 60.' },
  minTime: { type: 'string', description: 'Earliest time allowed, `HH:mm`.' },
  maxTime: { type: 'string', description: 'Latest time allowed, `HH:mm`.' },
  showNow: { type: 'boolean', default: 'true', description: 'Shows a "Now" shortcut.' },
  clearable: clearable('true'),
  name: nameDoc('Submits `HH:mm`.'),
  open,
  onOpenChange,
} satisfies PropDocs

// ColorPicker ----------------------------------------------------------------
const colorPicker = {
  value: { type: 'string', description: 'Chosen color as hex, when you control it.' },
  defaultValue: { type: 'string', default: "'#2563EB'", description: 'Starting color, when you let the component manage itself.' },
  onChange: { type: '(color: string) => void', description: 'Runs with a hex string, continuously while dragging.' },
  placeholder: placeholder('Pick a color'),
  swatches: { type: 'string[]', default: '16 colors', description: 'Preset hex colors. `[]` hides them.' },
  swatchesOnly: { type: 'boolean', default: 'false', description: 'Limits the choice to `swatches`, for brand palettes.' },
  closeOnSelect: { type: 'boolean', default: 'false', description: 'Closes the popup once a swatch is picked.' },
  name: nameDoc('Submits the hex string.'),
  open,
  onOpenChange,
} satisfies PropDocs

// FileUpload -----------------------------------------------------------------
const fileUpload = {
  value: { type: 'File[]', description: 'Chosen files, when you control it.' },
  defaultValue: { type: 'File[]', default: '[]', description: 'Starting files, when you let the component manage itself.' },
  onChange: { type: '(files: File[]) => void', description: 'Runs with the full list whenever a file is added or removed.' },
  onReject: { type: '(rejections: FileRejection[]) => void', description: 'Runs with the files that were refused. The reasons are also shown under the field.' },
  multiple: { type: 'boolean', default: 'true', description: 'Allows more than one file. When off, a new file replaces the old one.' },
  accept: { type: 'string', description: "Allowed types, e.g. `'image/*,.pdf'`. Checked for dropped files too." },
  maxSizeMB: { type: 'number', default: '10', description: 'Largest size per file, in megabytes.' },
  maxFiles: { type: 'number', default: '5', description: 'Most files allowed. Applies while `multiple` is on.' },
  getProgress: { type: '(file: File, index: number) => number | undefined', description: 'Upload progress from 0 to 100. Below 100, a bar is drawn under the file.' },
} satisfies PropDocs
const fileUploadLook = {
  variant: {
    type: 'string',
    default: "'default'",
    description: 'Shape of the drop area.',
    values: { default: 'Tall and centered.', compact: 'A single row.' } satisfies Record<NonNullable<FileUploadOwnProps['variant']>, string>,
  },
  icon: { type: 'ReactNode', default: '<UploadCloud />', description: 'Icon in the drop area.' },
  title: { type: 'ReactNode', default: "'Choose files or drag them here'", description: 'Main line of the drop area.' },
  hint: { type: 'ReactNode', default: 'accepted types and size', description: 'Second line of the drop area.' },
  showFileList: { type: 'boolean', default: 'true', description: 'Shows the chosen files below.' },
  renderFile: { type: '(file: File, remove: () => void) => ReactNode', description: 'Draws a file row yourself.' },
} satisfies PropDocs
const fileUploadStyle = {
  dropzoneClassName: cls('the drop area. Same as `className`'),
  fileClassName: cls('each file row'),
} satisfies PropDocs
const rejection = {
  file: { type: 'File', required: true, description: 'The refused file.' },
  reason: {
    type: 'string',
    required: true,
    description: 'Why it was refused.',
    values: { type: 'Does not match `accept`.', size: 'Larger than `maxSizeMB`.', count: 'Over the `maxFiles` limit.' } satisfies Record<FileRejection['reason'], string>,
  },
  message: { type: 'string', required: true, description: 'Ready-made English sentence.' },
} satisfies PropDocs

export const inputChecks: [
  Complete<Own<TextInputOwnProps>, typeof textInput & typeof textInputStyle>,
  Complete<Own<TextAreaOwnProps>, typeof textArea & typeof textAreaStyle>,
  Complete<Own<SelectOwnProps>, typeof select & typeof selectMenu & typeof menuStyle>,
  Complete<Own<MultiSelectOwnProps>, typeof multiSelect & typeof multiSelectMenu & typeof multiSelectStyle>,
  Complete<Omit<CheckboxOwnProps, keyof FieldProps>, typeof checkbox & typeof checkboxStyle>,
  Complete<Omit<SwitchOwnProps, keyof FieldProps>, typeof switchProps & typeof switchStyle>,
  Complete<Own<DatePickerOwnProps>, typeof datePicker & typeof pickerStyle>,
  Complete<Own<TimePickerOwnProps>, typeof timePicker & typeof pickerStyle>,
  Complete<Own<ColorPickerOwnProps>, typeof colorPicker & typeof pickerStyle>,
  Complete<Omit<FileUploadOwnProps, keyof FieldProps>, typeof fileUpload & typeof fileUploadLook & typeof fileUploadStyle>,
  Complete<BaseOption, typeof option>,
  Complete<MultiSelectOption, typeof multiOption>,
  Complete<DatePreset, typeof preset>,
  Complete<FileRejection, typeof rejection>,
] = [true, true, true, true, true, true, true, true, true, true, true, true, true, true]

const toggleFieldGroup = {
  ...fieldGroup,
  props: Object.fromEntries(Object.entries(fieldGroup.props).filter(([key]) => key !== 'labelAddon')),
}
const LIST_KEYS: [string, string][] = [
  ['Enter, Space or Down', 'Opens the list.'],
  ['Up and Down', 'Moves through the options.'],
  ['Home and End', 'Jumps to the first or last option (when there is no search box).'],
  ['A letter', 'Jumps to the next option starting with it (when there is no search box).'],
]
const ESC: [string, string] = ['Esc', 'Closes the popup and returns to the field. A surrounding modal stays open.']

export const inputDocs: ComponentDoc[] = [
  {
    slug: 'text-input',
    name: 'TextInput',
    category: 'Inputs',
    summary: 'A single-line text field with label, hint, error, icons and affixes.',
    usage: 'Covers text, email, password, search, number and other native types. For several lines, use TextArea.',
    groups: [{ title: 'Main props', props: { ...textInput, ...controlDocs } }, fieldGroup, stylingGroup(textInputStyle)],
    native: { element: 'input', receives: 'the `<input>`. `className` goes on the visible box around it' },
    examples: [
      { id: 'basic', title: 'Label, hint and error', description: 'Pass a message as `error` and the field turns red and announces it.' },
      { id: 'affixes', title: 'Icons, prefix and suffix', description: 'Icons decorate. A prefix or suffix completes the value without being part of it.' },
      { id: 'password', title: 'Password', description: '`type="password"` adds a show/hide button. `labelAddon` holds the reset link.' },
      { id: 'clearable', title: 'Clearable and loading', description: 'A clear button appears once there is text. `isLoading` shows a check in progress.' },
      { id: 'sizes', title: 'Sizes and variants', description: 'Three heights, two surfaces.' },
    ],
  },
  {
    slug: 'text-area',
    name: 'TextArea',
    category: 'Inputs',
    summary: 'A multi-line text field that can count characters and grow with its content.',
    usage: 'For notes, reasons and descriptions. Turn on `autoResize` when the length is hard to predict.',
    groups: [{ title: 'Main props', props: { ...textArea, ...controlDocs } }, fieldGroup, stylingGroup(textAreaStyle)],
    native: { element: 'textarea', receives: 'the `<textarea>`' },
    examples: [
      { id: 'count', title: 'Character count', description: '`showCount` with `maxLength`. The count turns amber near the limit.' },
      { id: 'auto-resize', title: 'Grows with the text', description: 'Starts at two lines and stops at `maxRows`.' },
    ],
  },
  {
    slug: 'select',
    name: 'Select',
    category: 'Inputs',
    summary: 'Pick one option from a list, with search, groups, icons and descriptions.',
    usage: 'Good from about five options. For two or three, a Switch or a row of buttons is quicker to use.',
    groups: [
      { title: 'Main props', props: { ...select, ...controlDocs } },
      { title: 'Menu', props: selectMenu },
      fieldGroup,
      stylingGroup(menuStyle),
    ],
    native: { element: 'trigger', receives: 'the closed field, a `<button>`' },
    types: [{ title: 'SelectOption', props: option }],
    examples: [
      { id: 'basic', title: 'Icons and descriptions', description: 'Each option can carry an icon, a second line and a badge.' },
      { id: 'groups', title: 'Search and groups', description: 'Options sharing a `group` are listed together. `searchable` filters them.' },
      { id: 'custom', title: 'Custom rows', description: 'Draw the rows and the chosen value yourself.' },
      { id: 'remote', title: 'Options from a server', description: 'Fetch in `onSearchChange`, show progress with `isLoading`, and turn local filtering off with `filterOption`.' },
    ],
    keyboard: [...LIST_KEYS, ['Enter', 'Picks the highlighted option.'], ESC],
  },
  {
    slug: 'multi-select',
    name: 'MultiSelect',
    category: 'Inputs',
    summary: 'Pick several options. Choices show as removable tags.',
    usage: 'For permissions, labels and members. When every option should stay visible, use a list of Checkboxes.',
    groups: [
      { title: 'Main props', props: { ...multiSelect, ...controlDocs } },
      { title: 'Menu', props: multiSelectMenu },
      fieldGroup,
      stylingGroup(multiSelectStyle),
    ],
    native: { element: 'trigger', receives: 'the `<button>` that opens the list. `className` goes on the visible box' },
    types: [{ title: 'MultiSelectOption', props: multiOption }],
    examples: [
      { id: 'basic', title: 'Tags', description: 'Tags past `maxVisibleTags` collapse into a count.' },
      { id: 'limit', title: 'With a limit', description: '`maxSelected` locks the remaining options once it is reached.' },
      { id: 'colors', title: 'Colored tags', description: 'Give options a `badgeColor` to tell them apart at a glance.' },
    ],
    keyboard: [...LIST_KEYS, ['Enter', 'Adds or removes the highlighted option.'], ['Backspace', 'Removes the last tag while the field is focused.'], ESC],
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'Inputs',
    summary: 'Turns one option on or off, on its own or in a list.',
    usage: 'For choices that take effect when a form is saved. For a setting that applies at once, use Switch.',
    groups: [{ title: 'Main props', props: checkbox }, toggleFieldGroup, stylingGroup(checkboxStyle)],
    native: { element: 'checkbox', receives: 'the real `<input type="checkbox">`' },
    examples: [
      { id: 'basic', title: 'With a description', description: 'The label and description are both clickable.' },
      { id: 'indeterminate', title: 'Select all', description: '`indeterminate` shows that only some of the group is chosen.' },
      { id: 'cards', title: 'Cards', description: '`variant="card"` makes the whole surface clickable.' },
    ],
    keyboard: [['Space', 'Toggles the checkbox.']],
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'Inputs',
    summary: 'Turns a setting on or off with immediate effect.',
    usage: 'For settings that apply the moment you flip them. Inside a form with a Save button, prefer Checkbox.',
    groups: [{ title: 'Main props', props: switchProps }, toggleFieldGroup, stylingGroup(switchStyle)],
    native: { element: 'trigger', receives: 'the `<button role="switch">`' },
    examples: [
      { id: 'basic', title: 'Settings list', description: 'The label sits on the left and the switch lines up on the right.' },
      { id: 'async', title: 'Saving', description: 'Set `isLoading` while the change is sent, so it cannot be flipped twice.' },
      { id: 'icons', title: 'Sizes and icons', description: 'Three sizes, with optional icons in the thumb.' },
    ],
    keyboard: [['Space or Enter', 'Flips the switch.']],
  },
  {
    slug: 'date-picker',
    name: 'DatePicker',
    category: 'Inputs',
    summary: 'Pick a date from a calendar, in the reader’s language.',
    usage: 'Values are plain `YYYY-MM-DD` strings with no time zone, so the day never shifts. Click the month name to jump by month or year.',
    groups: [{ title: 'Main props', props: { ...datePicker, ...controlDocs } }, fieldGroup, stylingGroup(pickerStyle)],
    native: { element: 'trigger', receives: 'the closed field, a `<button>`' },
    types: [{ title: 'DatePreset', props: preset }],
    examples: [
      { id: 'basic', title: 'Basic', description: 'Three shortcuts are included. Replace them with `presets`.' },
      { id: 'limits', title: 'Limits', description: 'A range with `minDate` and `maxDate`, and weekends blocked with `isDateDisabled`.' },
      { id: 'locale', title: 'Language and format', description: 'Only the display changes. The value is always `YYYY-MM-DD`.' },
    ],
    keyboard: [
      ['Arrow keys', 'Moves by day or week.'],
      ['Page Up and Page Down', 'Moves by month.'],
      ['Home and End', 'Moves to the start or end of the week.'],
      ['Enter', 'Picks the focused day.'],
      ESC,
    ],
  },
  {
    slug: 'time-picker',
    name: 'TimePicker',
    category: 'Inputs',
    summary: 'Pick a time from scrolling columns, in 12 or 24-hour format.',
    usage: 'Values are always 24-hour `HH:mm`, whatever is displayed.',
    groups: [{ title: 'Main props', props: { ...timePicker, ...controlDocs } }, fieldGroup, stylingGroup(pickerStyle)],
    native: { element: 'trigger', receives: 'the closed field, a `<button>`' },
    examples: [
      { id: 'basic', title: '12 and 24-hour', description: 'Same value, two displays.' },
      { id: 'limits', title: 'Office hours', description: 'Quarter-hour steps between 09:00 and 17:30.' },
    ],
    keyboard: [
      ['Up and Down', 'Moves within a column.'],
      ['Left and Right', 'Moves between columns.'],
      ['Enter', 'Picks the focused value.'],
      ESC,
    ],
  },
  {
    slug: 'color-picker',
    name: 'ColorPicker',
    category: 'Inputs',
    summary: 'Pick any color, type a hex value, or choose from presets.',
    usage: 'For brand settings and labels. Use `swatchesOnly` when the palette is fixed.',
    groups: [{ title: 'Main props', props: { ...colorPicker, ...controlDocs } }, fieldGroup, stylingGroup(pickerStyle)],
    native: { element: 'trigger', receives: 'the closed field, a `<button>`' },
    examples: [
      { id: 'basic', title: 'Any color', description: 'Drag in the area, move the hue, or paste a hex value.' },
      { id: 'swatches', title: 'Fixed palette', description: '`swatchesOnly` with your own colors.' },
    ],
    keyboard: [
      ['Arrow keys', 'Moves saturation and brightness by 2%. With Shift, by 10%.'],
      ['Enter', 'Applies a typed hex value.'],
      ESC,
    ],
  },
  {
    slug: 'file-upload',
    name: 'FileUpload',
    category: 'Inputs',
    summary: 'Choose or drop files, with previews, limits and upload progress.',
    usage: 'It collects and checks files. Sending them is up to you: read the list from `onChange` or submit the form.',
    groups: [
      { title: 'Main props', props: fileUpload },
      { title: 'Appearance', props: fileUploadLook },
      fieldGroup,
      stylingGroup(fileUploadStyle),
    ],
    native: { element: 'file', receives: 'the real `<input type="file">`' },
    types: [{ title: 'FileRejection', props: rejection }],
    examples: [
      { id: 'basic', title: 'Several files', description: 'Files that break a rule are refused and the reason is shown.' },
      { id: 'compact', title: 'Compact, one file', description: 'A single row that replaces the file each time.' },
      { id: 'progress', title: 'Progress', description: 'Return a number from `getProgress` to draw a bar. The upload here is simulated.' },
    ],
    keyboard: [['Space', 'Opens the file dialog.']],
  },
]
