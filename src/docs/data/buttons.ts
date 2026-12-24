import type { ButtonOwnProps } from '../../components/buttons/Button'
import type { IconButtonOwnProps } from '../../components/buttons/IconButton'
import type { ButtonSize, ButtonVariant } from '../../components/buttons/variants'
import type { Complete, ComponentDoc, PropDoc, PropDocs } from './types.ts'

export const variantValues = {
  default: 'Solid ink. Black in light mode, white in dark mode.',
  primary: 'Solid blue. The one main action on a screen.',
  soft: 'Pale blue. A second action that still stands out.',
  success: 'Solid green. Approve or complete.',
  destructive: 'Solid red. Delete or revoke.',
  danger: 'Same as `destructive`.',
  outline: 'Bordered. Cancel and other secondary actions.',
  secondary: 'Gray fill. Quiet actions.',
  ghost: 'No surface until hovered. Toolbars and table rows.',
  link: 'Looks like a text link.',
  info: 'Solid sky blue. Informational actions.',
  glass: 'Translucent with blur. Only over images.',
  shimmer: 'Solid ink with a slow passing highlight. One per page at most.',
} satisfies Record<ButtonVariant, string>

const variant = (def: string): PropDoc => ({
  type: 'ButtonVariant',
  default: def,
  description: 'Visual style. Pick by how important the action is.',
  values: variantValues,
})

const appearance = {
  variant: variant("'default'"),
  size: {
    type: 'ButtonSize',
    default: "'default'",
    description: 'Height, padding and text size.',
    values: {
      xs: '28px high. Inside dense rows.',
      sm: '32px high. Toolbars.',
      default: '36px high. Same as `md`.',
      md: '36px high. Forms and dialogs.',
      lg: '44px high. Touch screens and landing pages.',
      icon: '36px square with no padding.',
    } satisfies Record<ButtonSize, string>,
  },
  shape: {
    type: 'string',
    default: "'rounded'",
    description: 'Corner style.',
    values: { rounded: 'Follows the theme radius.', pill: 'Fully round ends.', square: 'Sharp corners.' } satisfies Record<NonNullable<ButtonOwnProps['shape']>, string>,
  },
  fullWidth: { type: 'boolean', default: 'false', description: 'Stretches to the width of its container.' },
  leftIcon: { type: 'ReactNode', description: 'Icon before the label. Sized for you.' },
  rightIcon: { type: 'ReactNode', description: 'Icon after the label. Sized for you.' },
} satisfies PropDocs

const behavior = {
  onClick: { type: '(event) => void | Promise<unknown>', description: 'Runs on click. Return a promise and set `autoLoading` to get loading and result states for free.' },
  isLoading: { type: 'boolean', default: 'false', description: 'Shows a spinner and blocks clicks. The button keeps its width.' },
  loadingText: { type: 'ReactNode', description: 'Label while loading. Without it the spinner replaces the label.' },
  autoLoading: { type: 'boolean', default: 'false', description: 'When `onClick` returns a promise: spinner while pending, then a checkmark or a warning for 1.6 seconds.' },
  successText: { type: 'ReactNode', default: 'children', description: 'Label shown with the checkmark after an `autoLoading` promise resolves.' },
  errorText: { type: 'ReactNode', default: 'children', description: 'Label shown with the warning after an `autoLoading` promise rejects.' },
} satisfies PropDocs

const link = {
  href: { type: 'string', description: 'Where to go.' },
  target: { type: 'string', description: 'Where to open it.', values: { _self: 'Same tab. The browser default.', _blank: 'New tab. `rel="noreferrer"` is added for you.' } },
  rel: { type: 'string', description: 'Link relationship.' },
  download: { type: 'string | boolean', description: 'Downloads instead of navigating. A string sets the file name.' },
} satisfies PropDocs

export const buttonDocs: ComponentDoc[] = [
  {
    slug: 'button',
    name: 'Button',
    category: 'Buttons',
    summary: 'Triggers an action, submits a form, or links somewhere while looking like a button.',
    usage: 'Use one `primary` button per screen or dialog. For an icon with no text, use IconButton, which requires an accessible name.',
    groups: [
      {
        title: 'Appearance',
        props: appearance,
      },
      {
        title: 'Behavior',
        props: behavior,
      },
      {
        title: 'As a link',
        description: 'Setting `href` renders a real `<a>`, so middle-click and "copy link" work.',
        props: link,
      },
    ],
    native: { element: 'button', receives: 'the `<button>` (or `<a>` when `href` is set)' },
    examples: [
      { id: 'variants', title: 'Variants', description: 'Thirteen styles, from the main action to a plain link.' },
      { id: 'sizes', title: 'Sizes and shapes', description: 'Heights match the form fields, so they line up in a row.' },
      { id: 'icons', title: 'With icons', description: 'Pass any icon element. It is sized to suit the button.' },
      { id: 'async', title: 'Loading and result states', description: 'Return a promise from `onClick`, add `autoLoading`, and the button reports how it went.' },
      { id: 'link', title: 'As a link', description: 'Add `href` to navigate.' },
    ],
    keyboard: [['Enter or Space', 'Activates the button.']],
  },
  {
    slug: 'icon-button',
    name: 'IconButton',
    category: 'Buttons',
    summary: 'A square or round button that holds only an icon, with an optional tooltip and badge.',
    usage: 'Always give it a `tooltip` or `ariaLabel`, because an icon alone says nothing to a screen reader.',
    groups: [
      {
        title: 'Main props',
        props: {
          icon: { type: 'ReactNode', required: true, description: 'The icon. Sized for you.' },
          ariaLabel: { type: 'string', default: 'tooltip', description: 'Accessible name. Falls back to `aria-label`, then to a text `tooltip`.' },
          tooltip: { type: 'ReactNode', description: 'Label shown on hover and on keyboard focus.' },
          tooltipSide: {
            type: 'string',
            default: "'top'",
            description: 'Preferred side. Flips when there is no room.',
            values: { top: 'Above.', bottom: 'Below.', left: 'To the left.', right: 'To the right.' },
          },
          tooltipDelay: { type: 'number', default: '300', description: 'Milliseconds of hover before the tooltip shows. Keyboard focus shows it at once.' },
          variant: variant("'secondary'"),
          size: {
            type: 'ButtonSize',
            default: "'default'",
            description: 'Width and height.',
            values: { xs: '28px.', sm: '32px.', default: '36px. Same as `md`.', md: '36px.', icon: '36px. Same as `md`.', lg: '44px.' } satisfies Record<ButtonSize, string>,
          },
          shape: {
            type: 'string',
            default: "'rounded'",
            description: 'Corner style.',
            values: { rounded: 'Follows the theme radius.', circle: 'Fully round.', square: 'Sharp corners.' },
          },
          badge: { type: 'number | string | boolean', description: 'Counter in the top corner. `true` draws a plain dot.' },
          isLoading: { type: 'boolean', default: 'false', description: 'Swaps the icon for a spinner and blocks clicks.' },
        } satisfies Record<keyof IconButtonOwnProps, PropDoc>,
      },
    ],
    native: { element: 'button', receives: 'the `<button>`' },
    examples: [
      { id: 'toolbar', title: 'Toolbar', description: 'Ghost buttons with tooltips. Hover, or tab through them.' },
      { id: 'badge', title: 'Badge', description: 'A number, a short text, or a dot.' },
      { id: 'shapes', title: 'Shapes and sizes', description: 'Three shapes, four sizes.' },
    ],
    keyboard: [
      ['Enter or Space', 'Activates the button.'],
      ['Tab', 'Focuses the button and shows its tooltip.'],
    ],
  },
]

export const buttonChecks: Complete<ButtonOwnProps, typeof appearance & typeof behavior & typeof link> = true
