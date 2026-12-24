import type { PropDocs } from './types.ts'

const GLOBAL: PropDocs = {
  className: { type: 'string', description: 'Extra classes. A Tailwind class here replaces the built-in one it conflicts with.' },
  style: { type: 'CSSProperties', description: 'Inline styles.' },
  id: { type: 'string', description: 'Element id. One is generated when you leave it out.' },
  title: { type: 'string', description: 'Browser tooltip text.' },
  tabIndex: { type: 'number', description: 'Position in the tab order.' },
  'data-*': { type: 'string', description: 'Any data attribute, for tests or analytics.' },
  'aria-*': { type: 'string', description: 'Any ARIA attribute.' },
  'onFocus, onBlur': { type: 'FocusEventHandler', description: 'Focus events.' },
  'onKeyDown, onPointerEnter, …': { type: 'EventHandler', description: 'Every other DOM event.' },
}

const { title: _title, ...WITHOUT_TITLE } = GLOBAL
void _title

/** The most useful native attributes per element. All others are forwarded as well. */
export const NATIVE = {
  button: {
    ...GLOBAL,
    type: { type: 'string', default: "'button'", description: 'What pressing it does inside a form.', values: { button: 'Nothing by itself. The default, so a stray button never submits a form.', submit: 'Submits the form.', reset: 'Resets the form.' } },
    autoFocus: { type: 'boolean', description: 'Focus when it first appears.' },
    form: { type: 'string', description: 'Id of the form it belongs to, when it sits outside that form.' },
    'name, value': { type: 'string', description: 'Sent with the form when this button submits it.' },
  },
  trigger: {
    ...GLOBAL,
    autoFocus: { type: 'boolean', description: 'Focus when it first appears.' },
    onClick: { type: 'MouseEventHandler', description: 'Runs before the menu opens or closes.' },
  },
  input: {
    ...GLOBAL,
    type: { type: 'string', default: "'text'", description: 'Kind of text field.', values: { text: 'Plain text.', email: 'Email keyboard on phones, basic format check.', password: 'Hides the text and adds a show/hide button.', search: 'Search keyboard on phones.', number: 'Numeric entry.', tel: 'Phone keypad.', url: 'URL keyboard on phones, basic format check.' } },
    name: { type: 'string', description: 'Key used when the form is submitted.' },
    value: { type: 'string', description: 'Current text, when you control it. Pair with `onChange`.' },
    defaultValue: { type: 'string', description: 'Starting text, when you let the field manage itself.' },
    onChange: { type: '(event: ChangeEvent) => void', description: 'Runs on every edit. Read `event.target.value`.' },
    placeholder: { type: 'string', description: 'Hint shown while empty. Not a replacement for `label`.' },
    readOnly: { type: 'boolean', description: 'Can be focused and copied, not edited.' },
    autoComplete: { type: 'string', description: "Browser autofill hint, e.g. `'email'` or `'new-password'`." },
    inputMode: { type: 'string', description: "On-screen keyboard to show, e.g. `'numeric'`." },
    'maxLength, minLength': { type: 'number', description: 'Length limits.' },
    pattern: { type: 'string', description: 'Regular expression the browser checks on submit.' },
    'min, max, step': { type: 'number | string', description: 'Limits for numeric types.' },
    autoFocus: { type: 'boolean', description: 'Focus when it first appears.' },
  },
  textarea: {
    ...GLOBAL,
    name: { type: 'string', description: 'Key used when the form is submitted.' },
    value: { type: 'string', description: 'Current text, when you control it. Pair with `onChange`.' },
    defaultValue: { type: 'string', description: 'Starting text, when you let the field manage itself.' },
    onChange: { type: '(event: ChangeEvent) => void', description: 'Runs on every edit. Read `event.target.value`.' },
    rows: { type: 'number', default: '4', description: 'Visible height in lines.' },
    placeholder: { type: 'string', description: 'Hint shown while empty.' },
    readOnly: { type: 'boolean', description: 'Can be focused and copied, not edited.' },
  },
  checkbox: {
    ...GLOBAL,
    name: { type: 'string', description: 'Key used when the form is submitted.' },
    value: { type: 'string', default: "'on'", description: 'Submitted when checked.' },
    autoFocus: { type: 'boolean', description: 'Focus when it first appears.' },
  },
  file: {
    ...GLOBAL,
    name: { type: 'string', description: 'Key used when the form is submitted. Sends exactly the files in the list.' },
    capture: { type: "'user' | 'environment'", description: 'Open the front or rear camera on phones.' },
  },
  div: {
    ...WITHOUT_TITLE,
  },
  span: {
    ...GLOBAL,
    onClick: { type: 'MouseEventHandler', description: 'Click handler.' },
  },
} satisfies Record<string, PropDocs>
