import type { ControlProps, FieldProps, FieldSize, FieldVariant } from '../../components/internal/fieldStyles'
import type { PropDocs, PropGroup } from './types.ts'

const field = {
  label: { type: 'ReactNode', description: 'Text above the field. Clicking it focuses the field.' },
  hideLabel: { type: 'boolean', default: 'false', description: 'Hides the label visually but keeps it for screen readers.' },
  labelAddon: { type: 'ReactNode', description: 'Content at the right end of the label row, such as a "Forgot password?" link.' },
  helperText: { type: 'ReactNode', description: 'Hint under the field. Replaced by `error` when there is one.' },
  error: { type: 'ReactNode | boolean', description: 'A message turns the field red and shows below it. `true` only turns it red.' },
  required: { type: 'boolean', default: 'false', description: 'Adds a red asterisk and marks the field as required for assistive tech.' },
  disabled: { type: 'boolean', default: 'false', description: 'Dims the field and blocks all interaction.' },
} satisfies Record<Exclude<keyof FieldProps, StylingKey>, PropDocs[string]>

type StylingKey = 'containerClassName' | 'labelClassName' | 'helperClassName' | 'errorClassName' | 'containerProps'

const styling = {
  containerClassName: { type: 'string', description: 'Classes for the outer wrapper (label, control and message).' },
  labelClassName: { type: 'string', description: 'Classes for the label.' },
  helperClassName: { type: 'string', description: 'Classes for the helper text.' },
  errorClassName: { type: 'string', description: 'Classes for the error message.' },
  containerProps: { type: 'HTMLAttributes<HTMLDivElement>', description: 'Any other attributes for the outer wrapper.' },
} satisfies Record<StylingKey, PropDocs[string]>

export const controlDocs = {
  size: {
    type: 'FieldSize',
    default: "'md'",
    description: 'Height and text size. Matches the Button size of the same name.',
    values: { sm: '32px high. Toolbars and filters.', md: '36px high. Forms.', lg: '44px high. Touch screens and sign-in pages.' } satisfies Record<FieldSize, string>,
  },
  variant: {
    type: 'FieldVariant',
    default: "'outline'",
    description: 'Surface of the field.',
    values: { outline: 'Border on the page background.', filled: 'Gray fill, no border until focused.' } satisfies Record<FieldVariant, string>,
  },
} satisfies Record<keyof ControlProps, PropDocs[string]>

export const fieldGroup: PropGroup = {
  title: 'Label and message',
  description: 'The same on every form component.',
  props: field,
}

export const stylingGroup = (own: PropDocs): PropGroup => ({
  title: 'Styling',
  description: 'Classes for each part. Your Tailwind classes replace the built-in ones they conflict with.',
  props: { ...own, ...styling },
})

export const toggleStylingGroup = stylingGroup

export const openDocs: PropDocs = {
  open: { type: 'boolean', description: 'Controls the popup yourself. Leave it out to let the component manage it.' },
  onOpenChange: { type: '(open: boolean) => void', description: 'Runs when the popup opens or closes.' },
}
