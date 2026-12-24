import { controlDocs, fieldGroup } from '../data/shared'
import type { ComponentDoc, PropDoc, PropDocs } from '../data/types'
import type { PlaygroundDef, Values } from '../playgrounds'

export type Kind = 'toggle' | 'choice' | 'text' | 'number'

export interface Choice {
  value: string
  label: string
  meaning: string
}

/** `"'md'"` becomes `md`, `"true"` becomes `true`. Defaults that are prose come out as undefined. */
export function parseDefault(prop: PropDoc | undefined): unknown {
  const raw = prop?.default
  if (raw === undefined) return undefined
  if (raw === 'true' || raw === 'false') return raw === 'true'
  if (/^\d+$/.test(raw)) return Number(raw)
  return /^'(.*)'$/.exec(raw)?.[1]
}

/** Every documented prop of a component by name. Earlier groups win. */
export function propsOf(doc: ComponentDoc): Record<string, PropDoc> {
  return Object.assign({}, ...doc.groups.map((g) => g.props).reverse())
}

/** Props a control may set that its page does not list by itself. */
const INHERITED: PropDocs = {
  ...fieldGroup.props,
  ...controlDocs,
  children: { type: 'ReactNode', description: 'What goes between the tags. For a button, its label.' },
  component: { type: 'string', description: 'Which wrapper you use. There is one for every input.' },
}

export function propDoc(doc: ComponentDoc, name: string): PropDoc {
  const prop = propsOf(doc)[name] ?? INHERITED[name]
  if (!prop) throw new Error(`The ${doc.name} playground uses "${name}", which is not documented.`)
  return prop
}

export function kindOf(def: PlaygroundDef, name: string, prop: PropDoc): Kind {
  if (def.icons?.[name] || prop.type === 'boolean') return 'toggle'
  if (def.choices?.[name] || prop.values) return 'choice'
  return prop.type === 'number' ? 'number' : 'text'
}

export function choicesOf(def: PlaygroundDef, name: string, prop: PropDoc): Choice[] {
  return Object.entries(def.choices?.[name] ?? prop.values ?? {}).map(([value, meaning]) => ({
    value,
    label: def.labels?.[name]?.[value] ?? value,
    // Weekday numbers mean what their label says.
    meaning: prop.type === 'number' ? '' : meaning,
  }))
}

/** What the prop does, or what the chosen value means. Shown right after someone changes it. */
export function hintFor(doc: ComponentDoc, def: PlaygroundDef, name: string, value: unknown): string {
  const prop = propDoc(doc, name)
  const meaning = choicesOf(def, name, prop).find((c) => c.value === String(value))?.meaning
  return meaning || prop.description
}

export function startingValues(doc: ComponentDoc, def: PlaygroundDef): Values {
  const values: Values = {}
  for (const name of def.controls) values[name] = parseDefault(propDoc(doc, name))
  return { ...values, ...def.initial }
}

const isEmpty = (value: unknown) => value === undefined || value === ''

/** What the component receives. */
export function toProps(def: PlaygroundDef, values: Values): Values {
  const props: Values = {}
  for (const [name, value] of Object.entries(values)) {
    if (isEmpty(value)) continue
    const icon = def.icons?.[name]
    props[name] = icon ? (value ? icon.element : undefined) : value
  }
  return props
}

/** What a person would write to get the same result. Defaults are left out. */
export function toCode(doc: ComponentDoc, def: PlaygroundDef, values: Values) {
  const fixed = typeof def.code === 'function' ? def.code(values) : (def.code ?? [])
  const attributes: string[] = []
  for (const [name, value] of Object.entries(values)) {
    if (name === 'children' || def.notProps?.includes(name) || isEmpty(value)) continue
    const icon = def.icons?.[name]
    if (icon) {
      if (value) attributes.push(`${name}={<${icon.name} />}`)
    } else if (value !== (parseDefault(propDoc(doc, name)) ?? false)) {
      attributes.push(value === true ? name : typeof value === 'string' ? `${name}="${value}"` : `${name}={${value}}`)
    }
  }
  attributes.push(...fixed)

  const tag = def.tag?.(values) ?? doc.name
  const attrs = attributes.length > 1 ? `\n  ${attributes.join('\n  ')}\n` : attributes.length ? ` ${attributes[0]}` : ''
  const end = attributes.length > 1 ? '' : ' '
  const jsx = values.children ? `<${tag}${attrs}>\n  ${String(values.children)}\n</${tag}>` : `<${tag}${attrs}${end}/>`

  // Icons and buttons used inside the attributes need an import as well.
  const used = [...new Set([...attributes.join(' ').matchAll(/<([A-Z]\w+)/g)].map((m) => m[1]))]
  const icons = used.filter((name) => name !== 'Button')
  const own = [tag, ...used.filter((name) => name === 'Button' && name !== tag)].join(', ')
  const imports = [...(icons.length ? [`import { ${icons.join(', ')} } from 'lucide-react'`] : []), importLine(own)]
  return `${imports.join('\n')}\n\n${jsx}`
}

export const importLine = (names: string) =>
  `import { ${names} } from '@thepadhiar/ui-components${names.startsWith('Formik') ? '/formik' : ''}'`

/** The type in words a beginner knows. The exact type is printed separately when it says more. */
export function plainType(prop: PropDoc): string {
  if (prop.values) return 'one of these values'
  if (prop.type === 'string') return 'text'
  if (prop.type === 'boolean') return 'true or false'
  if (prop.type === 'number') return 'number'
  if (prop.type === 'ReactNode') return 'text or JSX'
  if (prop.type.includes('=>')) return 'function'
  if (prop.type.endsWith('[]')) return 'list'
  return 'see the type'
}
