import React, { useState } from 'react'
import { Form, Formik } from 'formik'
import { Bell, Mail, Plus, Trash2, TriangleAlert, Users } from 'lucide-react'
import * as UI from '@thepadhiar/ui-components'
import * as FormikUI from '@thepadhiar/ui-components/formik'

export type Values = Record<string, unknown>

export interface PlaygroundDef {
  /** What a person can do with it, in a few words. Shown in the gallery and used by search. */
  job: string
  /** Props that get a control, most useful first. */
  controls: string[]
  /** Friendlier names for values that do not explain themselves. */
  labels?: Record<string, Record<string, string>>
  /** Starting values that differ from the defaults. */
  initial?: Values
  /** Offers a menu of examples for a prop that takes free text. Value to meaning. */
  choices?: Record<string, Record<string, string>>
  /** Icon props: an on/off switch, printed as `<Name />`. */
  icons?: Record<string, { name: string; element: React.ReactNode }>
  /** Attributes printed as written, because they hold data or handlers. */
  code?: string[] | ((values: Values) => string[])
  /** Tag name, when it depends on a value. */
  tag?: (values: Values) => string
  /** Controls that are not props, so they are left out of the code. */
  notProps?: string[]
  render: (props: Values) => React.ReactNode
  /** Small enough to draw once per value in the prop list. */
  thumb?: (props: Values) => React.ReactNode
  /** Picture for the gallery, when the running component would not show itself. */
  card?: React.ReactNode
}

const roles = ['Org admin', 'Compliance officer', 'Manager', 'Viewer'].map((r) => ({ value: r, label: r }))

const inFrame = (node: React.ReactNode) => <div className="w-full max-w-sm">{node}</div>

/** Turns loosely typed control values into an element. The controls only offer documented props. */
const el = (component: unknown, props: Values) => React.createElement(component as React.ElementType, props)

function WithTrigger({ label, children }: { label: string; children: (open: boolean, close: () => void) => React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <UI.Button onClick={() => setOpen(true)}>{label}</UI.Button>
      {children(open, () => setOpen(false))}
    </>
  )
}

/** A dialog drawn in place, for the gallery. The real one covers the page. */
function MiniDialog({ icon, title, text, children }: { icon?: React.ReactNode; title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="w-60 rounded-ui-lg border border-ui-line bg-ui-surface p-4 shadow-ui-pop">
      <div className="flex gap-3">
        {icon}
        <div>
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-0.5 text-[13px] leading-5 text-ui-ink-2">{text}</div>
        </div>
      </div>
      <div className="mt-3 flex justify-end gap-2">{children}</div>
    </div>
  )
}
const small = (variant: UI.ButtonVariant, label: string) => (
  <UI.Button size="xs" variant={variant}>
    {label}
  </UI.Button>
)

const modalCode = ['isOpen={open}', 'onClose={() => setOpen(false)}']

const formikFields = {
  FormikTextInput: { initial: '', extra: {}, code: [] },
  FormikSelect: { initial: '', extra: { options: roles }, code: ['options={roles}'] },
  FormikDatePicker: { initial: '', extra: {}, code: [] },
  FormikSwitch: { initial: false, extra: {}, code: [] },
} as const
type FormikName = keyof typeof formikFields

export const PLAYGROUNDS: Record<string, PlaygroundDef> = {
  button: {
    job: 'Start an action',
    controls: ['variant', 'size', 'shape', 'children', 'leftIcon', 'fullWidth', 'isLoading', 'disabled'],
    initial: { variant: 'primary', leftIcon: true, children: 'Add member' },
    icons: { leftIcon: { name: 'Plus', element: <Plus /> } },
    render: (p) => el(UI.Button, p),
    thumb: (p) => el(UI.Button, { ...p, size: p.size ?? 'sm', children: p.size === 'icon' ? <Plus /> : 'Save' }),
  },
  'icon-button': {
    job: 'Start an action from a toolbar',
    controls: ['variant', 'size', 'shape', 'tooltip', 'tooltipSide', 'isLoading', 'disabled'],
    initial: { tooltip: 'Notifications', variant: 'outline' },
    code: ['icon={<Bell />}'],
    render: (p) => el(UI.IconButton, { ...p, icon: <Bell /> }),
    thumb: (p) => el(UI.IconButton, { size: 'sm', variant: 'outline', ariaLabel: 'Example', ...p, icon: <Bell /> }),
  },
  'text-input': {
    job: 'Type a short answer',
    controls: ['size', 'variant', 'label', 'leftIcon', 'prefix', 'suffix', 'clearable', 'isLoading', 'helperText', 'error', 'required', 'disabled'],
    initial: { label: 'Work email', helperText: 'We send the invite here.', leftIcon: true },
    icons: { leftIcon: { name: 'Mail', element: <Mail /> } },
    code: ['placeholder="name@company.com"'],
    render: (p) => inFrame(el(UI.TextInput, { ...p, placeholder: 'name@company.com' })),
  },
  'text-area': {
    job: 'Write a few sentences',
    controls: ['size', 'variant', 'label', 'showCount', 'maxLength', 'autoResize', 'resize', 'helperText', 'error', 'required', 'disabled'],
    initial: { label: 'Reason', showCount: true, maxLength: 120 },
    render: (p) => inFrame(el(UI.TextArea, p)),
  },
  select: {
    job: 'Pick one from a list',
    controls: ['size', 'variant', 'label', 'placeholder', 'searchable', 'clearable', 'isLoading', 'helperText', 'error', 'required', 'disabled'],
    initial: { label: 'Role', clearable: true },
    code: ['options={roles}'],
    render: (p) => inFrame(el(UI.Select, { ...p, options: roles })),
  },
  'multi-select': {
    job: 'Pick several from a list',
    controls: ['size', 'variant', 'label', 'maxVisibleTags', 'maxSelected', 'searchable', 'clearable', 'helperText', 'error', 'required', 'disabled'],
    initial: { label: 'Roles', maxVisibleTags: 2 },
    code: ['options={roles}', "defaultValue={['Manager', 'Viewer']}"],
    render: (p) => inFrame(el(UI.MultiSelect, { ...p, options: roles, defaultValue: ['Manager', 'Viewer'] })),
  },
  checkbox: {
    job: 'Agree, or tick things off',
    controls: ['size', 'label', 'description', 'labelPosition', 'variant', 'indeterminate', 'error', 'required', 'disabled'],
    initial: { label: 'Email me a summary', description: 'Sent on Mondays.' },
    render: (p) => inFrame(el(UI.Checkbox, p)),
    thumb: (p) => el(UI.Checkbox, { label: 'Label', defaultChecked: true, ...p }),
  },
  switch: {
    job: 'Turn a setting on or off',
    controls: ['size', 'label', 'description', 'labelPosition', 'variant', 'isLoading', 'disabled', 'error'],
    initial: { label: 'Two-factor', description: 'Ask for a code at sign-in.' },
    code: ['defaultChecked'],
    render: (p) => inFrame(el(UI.Switch, { ...p, defaultChecked: true })),
    thumb: (p) => el(UI.Switch, { label: 'Label', defaultChecked: true, ...p }),
  },
  'date-picker': {
    job: 'Choose a day',
    controls: ['size', 'variant', 'label', 'minDate', 'maxDate', 'locale', 'weekStartsOn', 'closeOnSelect', 'clearable', 'helperText', 'error', 'required', 'disabled'],
    labels: {
      minDate: { '': 'Any', '2026-09-07': 'September 7', '2026-09-14': 'September 14' },
      maxDate: { '': 'Any', '2026-09-25': 'September 25', '2026-10-31': 'October 31' },
      locale: { '': 'Browser default', 'en-US': 'American English', 'en-GB': 'British English', de: 'German', fr: 'French', ja: 'Japanese' },
      weekStartsOn: { 0: 'Sunday', 1: 'Monday', 2: 'Tuesday', 3: 'Wednesday', 4: 'Thursday', 5: 'Friday', 6: 'Saturday' },
    },
    choices: {
      minDate: { '': 'Any day in the past.', '2026-09-07': 'Eight days before the chosen date.', '2026-09-14': 'The day before the chosen date.' },
      maxDate: { '': 'Any day in the future.', '2026-09-25': 'Ten days after the chosen date.', '2026-10-31': 'The end of the next month.' },
      locale: { '': 'Leave it out to follow the browser.', 'en-US': 'Sep 15, 2026', 'en-GB': '15 Sept 2026', de: '15.09.2026', fr: '15 sept. 2026', ja: '2026/09/15' },
    },
    initial: { label: 'Expires' },
    code: ['defaultValue="2026-09-15"'],
    render: (p) => inFrame(el(UI.DatePicker, { ...p, defaultValue: '2026-09-15' })),
  },
  'time-picker': {
    job: 'Choose a time',
    controls: ['size', 'variant', 'label', 'use12Hours', 'minuteStep', 'showNow', 'minTime', 'maxTime', 'clearable', 'helperText', 'error', 'required', 'disabled'],
    labels: {
      minTime: { '': 'Any', '08:00': '8:00 AM', '09:30': '9:30 AM' },
      maxTime: { '': 'Any', '17:30': '5:30 PM', '20:00': '8:00 PM' },
    },
    choices: {
      minTime: { '': 'From midnight.', '08:00': 'Earlier times are blocked.', '09:30': 'Earlier times are blocked.' },
      maxTime: { '': 'Until midnight.', '17:30': 'Later times are blocked.', '20:00': 'Later times are blocked.' },
    },
    initial: { label: 'Starts at' },
    code: ['defaultValue="14:30"'],
    render: (p) => inFrame(el(UI.TimePicker, { ...p, defaultValue: '14:30' })),
  },
  'color-picker': {
    job: 'Choose a color',
    controls: ['size', 'variant', 'label', 'swatchesOnly', 'closeOnSelect', 'helperText', 'error', 'required', 'disabled'],
    initial: { label: 'Accent color' },
    render: (p) => inFrame(el(UI.ColorPicker, p)),
  },
  'file-upload': {
    job: 'Attach files',
    controls: ['variant', 'label', 'accept', 'multiple', 'maxFiles', 'maxSizeMB', 'helperText', 'required', 'disabled'],
    labels: { accept: { '': 'Any file', 'image/*': 'Images', 'image/*,.pdf': 'Images and PDFs', '.csv,.xlsx': 'Spreadsheets' } },
    choices: {
      accept: {
        '': 'Leave it out to accept everything.',
        'image/*': 'Every image type.',
        'image/*,.pdf': 'Mix types and extensions with commas.',
        '.csv,.xlsx': 'Only these two extensions.',
      },
    },
    initial: { label: 'Attachments', accept: 'image/*,.pdf' },
    card: (
      <div className="w-full">
        <UI.FileUpload variant="compact" label="Attachments" />
      </div>
    ),
    render: (p) => <div className="w-full max-w-sm">{el(UI.FileUpload, p)}</div>,
  },
  modal: {
    job: 'Finish a short task on top of the page',
    controls: ['size', 'position', 'title', 'description', 'children', 'showCloseButton', 'closeOnOutsideClick', 'closeOnEsc'],
    initial: { title: 'Rename team', description: 'Everyone sees the new name.', children: 'Any content goes here.' },
    code: [...modalCode, 'footer={<Button>Save</Button>}'],
    card: (
      <MiniDialog title="Rename team" text="Everyone sees the new name.">
        {small('outline', 'Cancel')}
        {small('primary', 'Save')}
      </MiniDialog>
    ),
    render: (p) => (
      <WithTrigger label="Open modal">
        {(open, close) => el(UI.Modal, { ...p, isOpen: open, onClose: close, footer: <UI.Button onClick={close}>Save</UI.Button> })}
      </WithTrigger>
    ),
  },
  'dialog-modal': {
    job: 'Confirm before something happens',
    controls: ['size', 'title', 'description', 'iconType', 'confirmVariant', 'confirmText', 'cancelText', 'isLoading'],
    initial: { title: 'Publish the new policy?', description: 'It applies right away.', iconType: 'warning', confirmText: 'Publish' },
    code: [...modalCode, 'onConfirm={publish}'],
    card: (
      <MiniDialog icon={<TriangleAlert className="mt-0.5 size-4.5 shrink-0 text-ui-warning-ink" />} title="Publish the policy?" text="It applies right away.">
        {small('outline', 'Cancel')}
        {small('primary', 'Publish')}
      </MiniDialog>
    ),
    render: (p) => (
      <WithTrigger label="Open dialog">
        {(open, close) => el(UI.DialogModal, { ...p, isOpen: open, onClose: close, onConfirm: close })}
      </WithTrigger>
    ),
  },
  'delete-modal': {
    job: 'Think twice before deleting',
    controls: ['title', 'itemName', 'message', 'requiredConfirmationText', 'confirmText', 'cancelText', 'isDeleting'],
    initial: { title: 'Delete this role?', itemName: 'Billing reviewer', requiredConfirmationText: 'DELETE' },
    code: [...modalCode, 'onConfirm={remove}'],
    card: (
      <MiniDialog icon={<Trash2 className="mt-0.5 size-4.5 shrink-0 text-ui-danger-ink" />} title="Delete this role?" text="This cannot be undone.">
        {small('outline', 'Cancel')}
        {small('danger', 'Delete')}
      </MiniDialog>
    ),
    render: (p) => (
      <WithTrigger label="Delete role">
        {(open, close) => el(UI.DeleteModal, { ...p, isOpen: open, onClose: close, onConfirm: close })}
      </WithTrigger>
    ),
  },
  'info-modal': {
    job: 'Look up the details of a record',
    controls: ['size', 'title', 'subtitle', 'closeButtonText'],
    initial: { title: 'Elena Rostova', subtitle: 'Platform engineering' },
    code: [...modalCode, 'items={details}'],
    card: (
      <div className="w-60 rounded-ui-lg border border-ui-line bg-ui-surface p-4 text-[13px] shadow-ui-pop">
        <div className="text-sm font-semibold">Elena Rostova</div>
        <div className="mt-2.5 flex justify-between"><span className="text-ui-ink-2">Role</span>Org admin</div>
        <div className="mt-1.5 flex justify-between"><span className="text-ui-ink-2">Team</span>Platform</div>
        <div className="mt-1.5 flex justify-between"><span className="text-ui-ink-2">Joined</span>Sep 2024</div>
      </div>
    ),
    render: (p) => (
      <WithTrigger label="View member">
        {(open, close) =>
          el(UI.InfoModal, {
            ...p,
            isOpen: open,
            onClose: close,
            items: [
              { label: 'Role', value: 'Org admin' },
              { label: 'Member ID', value: 'usr_8f2c41', copyable: true },
            ],
          })
        }
      </WithTrigger>
    ),
  },
  'profile-avatar': {
    job: 'Recognize a person',
    controls: ['size', 'shape', 'name', 'src', 'color', 'showStatus', 'status', 'ring', 'isEditable'],
    labels: { src: { '': 'No photo', '/elena.svg': 'A photo', '/missing.jpg': 'A broken link' } },
    choices: {
      src: { '': 'Leave it out to show initials.', '/elena.svg': 'Any image address.', '/missing.jpg': 'Falls back to the initials.' },
    },
    initial: { name: 'Elena Rostova', size: '2xl', color: 'blue', showStatus: true },
    card: (
      <div className="flex items-center gap-3">
        <UI.ProfileAvatar name="Elena Rostova" src="/elena.svg" size="lg" showStatus />
        <UI.ProfileAvatar name="Marcus Lee" color="blue" size="lg" />
        <UI.ProfileAvatar name="Amara Okafor" color="emerald" size="lg" />
      </div>
    ),
    render: (p) => el(UI.ProfileAvatar, p),
    thumb: (p) => el(UI.ProfileAvatar, { name: 'Elena Rostova', showStatus: 'status' in p, color: 'blue', ...p }),
  },
  'data-table': {
    job: 'Search, sort and act on records',
    controls: ['variant', 'density', 'striped', 'selectable', 'searchable', 'paginated', 'isLoading'],
    code: ['data={teams}', 'columns={columns}', 'getRowId={(team) => team.name}'],
    card: (
      <div className="w-full overflow-hidden rounded-ui-lg border border-ui-line bg-ui-surface text-[13px]">
        {[['Team', 'Members'], ['Platform', '24'], ['Finance', '9'], ['Support', '31']].map(([team, members], i) => (
          <div key={team} className={`flex justify-between px-3 py-2 ${i ? 'border-t border-ui-line' : 'bg-ui-canvas text-ui-ink-2'}`}>
            <span>{team}</span>
            <span>{members}</span>
          </div>
        ))}
      </div>
    ),
    render: (p) => (
      <div className="w-full self-start">
        {el(UI.DataTable, {
          ...p,
          defaultPageSize: 5,
          getRowId: (r: { name: string }) => r.name,
          columns: [
            {
              key: 'name',
              header: 'Team',
              sortable: true,
              render: (r: { name: string }) => (
                <span className="flex items-center gap-2">
                  <Users className="size-4 text-ui-ink-3" />
                  {r.name}
                </span>
              ),
            },
            { key: 'members', header: 'Members', sortable: true, align: 'right' },
          ],
          data: [
            { name: 'Platform', members: 24 },
            { name: 'Finance', members: 9 },
            { name: 'Support', members: 31 },
            { name: 'Legal', members: 6 },
            { name: 'Design', members: 12 },
            { name: 'Research', members: 8 },
          ],
          rowActions: () => <UI.IconButton size="sm" variant="ghost" icon={<Trash2 />} ariaLabel="Remove team" />,
        })}
      </div>
    ),
  },
  formik: {
    job: 'Fill in a form that Formik validates',
    controls: ['component', 'name', 'label', 'helperText', 'required', 'disabled'],
    choices: {
      component: {
        FormikTextInput: 'Stores text.',
        FormikSelect: 'Stores the value of the chosen option.',
        FormikDatePicker: 'Stores a date as `YYYY-MM-DD`.',
        FormikSwitch: 'Stores true or false.',
      },
    },
    initial: { component: 'FormikTextInput', name: 'team', label: 'Team', required: true },
    notProps: ['component'],
    tag: (v) => String(v.component),
    code: (v) => [...(formikFields[v.component as FormikName]?.code ?? [])],
    card: (
      <div className="w-full">
        <UI.TextInput label="Team" error="Enter a team name." placeholder="Platform" />
      </div>
    ),
    render: ({ component, ...p }) => {
      const field = formikFields[component as FormikName]
      const name = String(p.name || 'team')
      return (
        <Formik
          key={`${component}-${name}`}
          initialValues={{ [name]: field.initial as unknown }}
          validate={(values) => (p.required && !values[name] ? { [name]: 'Fill this in.' } : {})}
          onSubmit={() => {}}
        >
          {({ values }) => (
            <Form className="w-full max-w-sm" noValidate>
              {el(FormikUI[component as FormikName], { ...field.extra, ...p, name })}
              <p className="mt-6 text-sm text-ui-ink-2">
                Formik now holds <code className="font-mono text-[13px] text-ui-ink">{JSON.stringify(values)}</code>
              </p>
            </Form>
          )}
        </Formik>
      )
    },
  },
}
