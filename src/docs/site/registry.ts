import type { ComponentType } from 'react'

const modules = import.meta.glob<{ default: ComponentType }>('../examples/*/*.tsx', { eager: true })
const sources = import.meta.glob<string>('../examples/*/*.{ts,tsx}', { eager: true, query: '?raw', import: 'default' })

/** The running example together with the exact file it runs from. */
export function getExample(slug: string, id: string) {
  const path = `../examples/${slug}/${id}.tsx`
  const code = sources[path].trimEnd()
  const helper = /from '\.\/(\w+)'/.exec(code)?.[1]
  return {
    Component: modules[path].default,
    files: [
      { name: `${id}.tsx`, code },
      ...(helper ? [{ name: `${helper}.ts`, code: sources[`../examples/${slug}/${helper}.ts`].trimEnd() }] : []),
    ],
  }
}
