export interface PropDoc {
  /** TypeScript type as shown to readers. */
  type: string
  description: string
  default?: string
  required?: boolean
  /** Every allowed value and what it does. */
  values?: Record<string, string>
}

export type PropDocs = Record<string, PropDoc>

export interface PropGroup {
  title: string
  description?: string
  props: PropDocs
}

export interface ExampleDoc {
  /** File name in `examples/<slug>/`, without the extension. */
  id: string
  title: string
  description: string
}

export type Category = 'Buttons' | 'Inputs' | 'Dialogs' | 'Display' | 'Forms'

export interface ComponentDoc {
  slug: string
  name: string
  category: Category
  summary: string
  /** When to reach for this component, and when not to. */
  usage: string
  groups: PropGroup[]
  /** The element that receives every other attribute. */
  native?: { element: keyof typeof import('./native.ts').NATIVE; receives: string }
  /** Object shapes used by the props. */
  types?: PropGroup[]
  examples: ExampleDoc[]
  keyboard?: [keys: string, action: string][]
}

/**
 * Compile-time guard that keeps the docs honest. It is `true` only when `Docs` describes exactly
 * the props in `Own`; otherwise the build fails and the error names the prop that drifted.
 */
export type Complete<Own, Docs> = [Exclude<keyof Own, keyof Docs>, Exclude<keyof Docs, keyof Own>] extends [never, never]
  ? true
  : { undocumented: Exclude<keyof Own, keyof Docs>; unknown: Exclude<keyof Docs, keyof Own> }
