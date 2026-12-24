import { buttonDocs } from './buttons.ts'
import { inputDocs } from './inputs.ts'
import { restDocs } from './rest.ts'
import type { Category } from './types.ts'

export const COMPONENTS = [...buttonDocs, ...inputDocs, ...restDocs]
export const CATEGORIES: Category[] = ['Buttons', 'Inputs', 'Dialogs', 'Display', 'Forms']

/** Pages that are not about one component. */
export const GUIDES = [
  { slug: 'setup', name: 'Set up', summary: 'Install the package and add the styles.' },
  { slug: 'components', name: 'All components', summary: 'Every component at a glance.' },
  { slug: 'theming', name: 'Theme', summary: 'Use your own colors, corners and shadows.' },
  { slug: 'styling', name: 'Customize', summary: 'Change one component only.' },
]
