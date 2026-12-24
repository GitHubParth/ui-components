import { useState } from 'react'
import { Search } from 'lucide-react'
import { Modal, TextInput } from '@thepadhiar/ui-components'
import { COMPONENTS, GUIDES } from '../data'
import { PLAYGROUNDS } from '../playgrounds'
import { navigate } from './useRoute'

interface Hit {
  href: string
  title: string
  detail: string
  /** Extra text that is searched but not shown. */
  also?: string
}

const PAGES: Hit[] = [
  ...COMPONENTS.map((c) => ({ href: `/${c.slug}`, title: c.name, detail: PLAYGROUNDS[c.slug].job, also: c.summary })),
  ...GUIDES.map((g) => ({ href: `/${g.slug}`, title: g.name, detail: g.summary })),
]
const PROPS: Hit[] = COMPONENTS.flatMap((c) =>
  c.groups
    .filter((g) => !['Label and message', 'Styling', 'From Modal', 'Wrappers'].includes(g.title))
    .flatMap((g) => Object.keys(g.props).map((name) => ({ href: `/${c.slug}/${name}`, title: name, detail: `Prop of ${c.name}` })))
)

/** Finds by name, by prop, or by what it is for: every word has to appear somewhere. */
function find(query: string): Hit[] {
  const q = query.trim().toLowerCase()
  if (!q) return PAGES
  const words = q.split(/\s+/)
  const rank = ({ title }: Hit) => (title.toLowerCase() === q ? 0 : title.toLowerCase().startsWith(q) ? 1 : 2)
  const pages = PAGES.filter((h) => words.every((w) => `${h.title} ${h.detail} ${h.also ?? ''}`.toLowerCase().includes(w)))
  const props = PROPS.filter((h) => h.title.toLowerCase().includes(q))
  return [...pages.sort((a, b) => rank(a) - rank(b)), ...props.sort((a, b) => rank(a) - rank(b))].slice(0, 40)
}

export function SearchDialog({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const hits = find(query)

  const go = (hit: Hit | undefined) => {
    if (!hit) return
    navigate(hit.href)
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      onAfterClose={() => {
        setQuery('')
        setActive(0)
      }}
      position="top"
      showCloseButton={false}
      aria-label="Search the docs"
      bodyClassName="flex flex-col overflow-hidden p-0"
    >
      <div className="shrink-0 border-b border-ui-line p-2">
        <TextInput
          label="Search"
          hideLabel
          size="lg"
          leftIcon={<Search />}
          placeholder="Try “date”, “delete” or a prop name"
          className="border-0 shadow-none focus-within:ring-0"
          value={query}
          role="combobox"
          aria-expanded="true"
          aria-controls="search-results"
          aria-activedescendant={hits.length ? `hit-${active}` : undefined}
          onChange={(e) => {
            setQuery(e.target.value)
            setActive(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault()
              const next = (active + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % Math.max(hits.length, 1)
              setActive(next)
              document.getElementById(`hit-${next}`)?.scrollIntoView({ block: 'nearest' })
            } else if (e.key === 'Enter') {
              e.preventDefault()
              go(hits[active])
            }
          }}
        />
      </div>
      <div id="search-results" role="listbox" aria-label="Results" className="ui-scroll h-88 overflow-y-auto p-2">
        {hits.length === 0 && <p className="px-3 py-8 text-center">Nothing matches “{query}”. Try a simpler word, such as list or date.</p>}
        {hits.map((hit, i) => (
          <div
            key={`${hit.href}-${hit.title}`}
            id={`hit-${i}`}
            role="option"
            aria-selected={i === active}
            onPointerMove={() => setActive(i)}
            onClick={() => go(hit)}
            className="flex cursor-pointer items-baseline gap-3 rounded-ui px-3 py-2 aria-selected:bg-ui-muted"
          >
            <span className="shrink-0 font-medium text-ui-ink">{hit.title}</span>
            <span className="truncate text-[13px] text-ui-ink-3">{hit.detail}</span>
          </div>
        ))}
      </div>
    </Modal>
  )
}
