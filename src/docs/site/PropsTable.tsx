import { cn } from '../../components/internal/cn'
import type { PropDoc } from '../data/types'
import { PLAYGROUNDS } from '../playgrounds'
import { plainType } from './playgroundModel'
import { Text } from './Text'

/** One row per prop: its name and type, what it does with every allowed value, and its default. */
export function PropsTable({ slug, props, marked }: { slug?: string; props: [string, PropDoc][]; marked?: string }) {
  return (
    <div role="table" className="border-b border-ui-line text-sm leading-6">
      <div role="row" className="hidden border-b border-ui-line py-2 text-[13px] text-ui-ink-3 md:grid md:grid-cols-[11rem_minmax(0,1fr)_8rem] md:gap-6">
        <span role="columnheader">Prop</span>
        <span role="columnheader">What it does</span>
        <span role="columnheader">Default</span>
      </div>
      {props.map(([name, prop]) => (
        <div
          key={name}
          role="row"
          id={slug ? `prop-${name}` : undefined}
          className={cn(
            'grid scroll-mt-20 gap-x-6 gap-y-1 border-t border-ui-line py-3.5 md:grid-cols-[11rem_minmax(0,1fr)_8rem] md:first-of-type:border-t-0',
            marked === name && 'animate-doc-mark'
          )}
        >
          <div role="cell" className="min-w-0">
            <code className="font-mono text-[13px] font-semibold [overflow-wrap:anywhere]">{name}</code>
            {prop.required && <span className="ml-2 rounded-full bg-ui-danger-soft px-1.5 py-0.5 text-xs font-medium text-ui-danger-ink">Required</span>}
            <div className="text-[13px] leading-5 text-ui-ink-3">{plainType(prop)}</div>
          </div>
          <div role="cell" className="min-w-0">
            <p>
              <Text>{prop.description}</Text>
            </p>
            {!['string', 'boolean', 'number', 'ReactNode'].includes(prop.type) && !prop.values && (
              <code className="mt-0.5 block font-mono text-xs leading-5 [overflow-wrap:anywhere] text-ui-ink-3">{prop.type}</code>
            )}
            {prop.values && <Values slug={slug} name={name} prop={prop} />}
          </div>
          <div role="cell" className={cn('font-mono text-[13px] [overflow-wrap:anywhere] text-ui-ink-2', !prop.default && 'max-md:hidden')}>
            {prop.default && <span className="font-sans text-ui-ink-3 md:hidden">Default </span>}
            {prop.default}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Every allowed value with its meaning, drawn for real when the component is small enough. */
function Values({ slug, name, prop }: { slug?: string; name: string; prop: PropDoc }) {
  const thumb = slug ? PLAYGROUNDS[slug]?.thumb : undefined
  return (
    <ul className="mt-2 flex flex-col gap-1">
      {Object.entries(prop.values ?? {}).map(([value, meaning]) => (
        <li key={value} className="flex items-center gap-3">
          <code className="w-24 shrink-0 font-mono text-[13px]">
            <span className="rounded-[5px] bg-ui-muted px-1.5 py-0.5">{prop.type === 'number' ? value : `'${value}'`}</span>
          </code>
          <span className="min-w-0 flex-1 leading-5 text-ui-ink-2">
            <Text>{meaning}</Text>
          </span>
          {thumb && (
            <span inert aria-hidden="true" data-ui className="flex min-h-8 max-w-36 shrink-0 items-center justify-end">
              {thumb({ [name]: value })}
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}
