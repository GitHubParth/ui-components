import type { BaseOption } from './OptionList'

/** Default search (label + description), then options of the same group brought together. */
export function visibleOptions<T extends BaseOption>(
  options: T[],
  query: string,
  filter?: (option: T, query: string) => boolean
): T[] {
  const q = query.trim().toLowerCase()
  const matches = !q
    ? options
    : options.filter((o) =>
        filter ? filter(o, query) : `${o.label} ${o.description ?? ''}`.toLowerCase().includes(q)
      )
  if (!matches.some((o) => o.group)) return matches
  const groups = new Map<string, T[]>()
  for (const o of matches) {
    const key = o.group ?? ''
    groups.set(key, [...(groups.get(key) ?? []), o])
  }
  return [...groups.values()].flat()
}
