import { useState } from 'react'
import { ChevronDown, RotateCcw } from 'lucide-react'
import { Button, Select, Switch, TextInput } from '@thepadhiar/ui-components'
import { cn } from '../../components/internal/cn'
import type { ComponentDoc } from '../data/types'
import { PLAYGROUNDS, type PlaygroundDef, type Values } from '../playgrounds'
import { CodeBlock } from './CodeBlock'
import { Text } from './Text'
import { choicesOf, hintFor, kindOf, propDoc, startingValues, toCode, toProps } from './playgroundModel'

/** Controls shown before "More options". Enough for the common choices, few enough to take in. */
const FIRST = 6

/** The running component, a panel to adjust it, and the code for exactly what is showing. */
export function Playground({ doc }: { doc: ComponentDoc }) {
  const def = PLAYGROUNDS[doc.slug]
  const [start] = useState(() => startingValues(doc, def))
  const [values, setValues] = useState<Values>(start)
  const [all, setAll] = useState(false)
  const [last, setLast] = useState<string>()

  // What you type first, then what you pick, then what you flip.
  const order = { text: 0, number: 0, choice: 1, toggle: 2 }
  const names = def.controls
  const main = names.length > FIRST + 1 ? names.slice(0, FIRST) : names
  const shown = [...(all ? names : main)].sort(
    (a, b) => order[kindOf(def, a, propDoc(doc, a))] - order[kindOf(def, b, propDoc(doc, b))]
  )

  return (
    <div className="mt-7 overflow-hidden rounded-xl border border-ui-line bg-ui-surface">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="flex min-w-0 flex-col">
          <div data-ui className="ui-scroll flex min-h-60 flex-1 items-center justify-center overflow-auto p-6 sm:p-8">
            {def.render(toProps(def, values))}
          </div>
          {/* Explains whatever was just changed, so nobody has to look it up. */}
          <p className="flex min-h-16 items-center justify-center border-t border-ui-line px-5 py-2.5 text-center text-sm leading-5 text-ui-ink-2" aria-live="polite">
            {last ? (
              <span>
                <code className="mr-1.5 font-mono text-[13px] font-semibold text-ui-ink">{last}</code>
                <Text>{hintFor(doc, def, last, values[last])}</Text>
              </span>
            ) : (
              <span className="text-ui-ink-3">Change an option to see what it does.</span>
            )}
          </p>
        </div>
        <div className="border-t border-ui-line bg-ui-canvas p-4 lg:border-t-0 lg:border-l">
          <div className="mb-3 flex h-7 items-center justify-between">
            <h2 className="text-sm font-semibold">Try it</h2>
            {values !== start && (
              <Button variant="ghost" size="xs" leftIcon={<RotateCcw />} onClick={() => {
                setValues(start)
                setLast(undefined)
              }}>
                Reset
              </Button>
            )}
          </div>
          <div className="grid gap-3 sm:max-lg:grid-cols-2 sm:max-lg:gap-x-6">
            {shown.map((name) => (
              <Control key={name} doc={doc} def={def} name={name} value={values[name]} onChange={(v) => {
                setValues((old) => ({ ...old, [name]: v }))
                setLast(name)
              }} />
            ))}
          </div>
          {main !== names && (
            <Button
              className="mt-3 -ml-2.5"
              variant="ghost"
              size="sm"
              aria-expanded={all}
              onClick={() => setAll(!all)}
              rightIcon={<ChevronDown className={cn('transition-transform duration-200', all && 'rotate-180')} />}
            >
              {all ? 'Fewer options' : `${names.length - main.length} more options`}
            </Button>
          )}
        </div>
      </div>
      <CodeBlock code={toCode(doc, def, values)} />
    </div>
  )
}

interface ControlProps {
  doc: ComponentDoc
  def: PlaygroundDef
  name: string
  value: unknown
  onChange: (value: unknown) => void
}

function Control({ doc, def, name, value, onChange }: ControlProps) {
  const prop = propDoc(doc, name)
  const kind = kindOf(def, name, prop)
  const label = { label: name, labelClassName: 'font-mono text-[13px] font-normal text-ui-ink-2', size: 'sm' } as const

  if (kind === 'toggle') {
    return <Switch {...label} checked={Boolean(value)} onChange={onChange} containerClassName="min-h-7 justify-center" />
  }

  if (kind === 'choice') {
    const choices = choicesOf(def, name, prop)
    const pick = (v: string) => onChange(prop.type === 'number' ? Number(v) : v)
    const current = String(value ?? '')

    // A few short values: show them all, one click each.
    if (choices.length <= 4 && choices.reduce((n, c) => n + c.label.length, 0) <= 24) {
      return (
        <fieldset className="min-w-0">
          <legend className={cn(label.labelClassName, 'mb-1.5')}>{name}</legend>
          <div className="flex rounded-ui bg-ui-muted-hover/70 p-0.5">
            {choices.map((c) => (
              <button
                key={c.value}
                type="button"
                title={c.meaning.replaceAll('`', '')}
                aria-pressed={c.value === current}
                onClick={() => pick(c.value)}
                className="h-7 flex-1 cursor-pointer rounded-[calc(var(--ui-radius)-2px)] px-1.5 text-[13px] text-ui-ink-2 outline-none transition-colors hover:text-ui-ink focus-visible:ring-2 focus-visible:ring-ui-accent aria-pressed:bg-ui-surface aria-pressed:font-medium aria-pressed:text-ui-ink aria-pressed:shadow-ui-xs"
              >
                {c.label}
              </button>
            ))}
          </div>
        </fieldset>
      )
    }
    return (
      <Select
        {...label}
        options={choices.map((c) => ({ value: c.value, label: c.label, description: c.meaning.replaceAll('`', '') || undefined }))}
        value={current}
        onChange={pick}
        placeholder="Not set"
        menuClassName="min-w-72"
      />
    )
  }

  const numeric = kind === 'number'
  return (
    <TextInput
      {...label}
      type={numeric ? 'number' : 'text'}
      min={numeric ? 1 : undefined}
      placeholder={numeric ? 'No limit' : 'Empty'}
      value={value === undefined ? '' : String(value)}
      onChange={(e) => {
        const text = e.target.value
        onChange(numeric && text !== '' ? Math.max(1, Number(text)) : text)
      }}
    />
  )
}
