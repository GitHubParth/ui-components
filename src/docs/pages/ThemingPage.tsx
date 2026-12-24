import { useState } from 'react'
import { Button, Checkbox, ColorPicker, ProfileAvatar, Select, Switch, TextInput } from '@thepadhiar/ui-components'
import { brandCss, brandVars } from '../site/brand'
import { CodeBlock } from '../site/CodeBlock'
import { Heading, PageTitle, Text } from '../site/Text'

const RADIUS = [
  { value: '0rem', label: 'Square' },
  { value: '0.25rem', label: 'Slight, 4px' },
  { value: '0.5rem', label: 'Default, 8px' },
  { value: '0.75rem', label: 'Round, 12px' },
  { value: '1rem', label: 'Very round, 16px' },
]
const TOKENS: [title: string, about: string, tokens: [name: string, use: string][]][] = [
  ['Surfaces', 'What things sit on.', [
    ['canvas', 'Page background'],
    ['surface', 'Cards and dialogs'],
    ['raised', 'Popups and menus'],
    ['field', 'Inside of form fields'],
    ['muted', 'Hover rows, tags, quiet buttons'],
    ['muted-hover', 'The same, hovered'],
    ['line', 'Dividers and card borders'],
    ['line-strong', 'Field and button borders'],
  ]],
  ['Text', 'Three strengths of ink.', [
    ['ink', 'Main text'],
    ['ink-2', 'Secondary text'],
    ['ink-3', 'Hints, placeholders and icons'],
  ]],
  ['Accent', 'The one color that means "act here".', [
    ['accent', 'Primary buttons, checked controls, focus'],
    ['accent-hover', 'The same, hovered'],
    ['accent-fg', 'Text on the accent'],
    ['accent-soft', 'Selected rows and pale fills'],
    ['accent-ink', 'Links and text in the accent color'],
  ]],
  ['States', 'Good, careful, stop and note.', [
    ['success', 'Success fill. Also -hover, -soft and -ink'],
    ['warning', 'Warning fill. Also -soft and -ink'],
    ['danger', 'Error and delete fill. Also -hover, -soft and -ink'],
    ['info', 'Information fill. Also -hover, -soft and -ink'],
  ]],
]

const CORNERS: [name: string, scale: number, use: string][] = [
  ['rounded-ui-sm', 0.75, 'Menu rows, tags and days'],
  ['rounded-ui', 1, 'Buttons and fields'],
  ['rounded-ui-lg', 1.5, 'Popups and cards'],
  ['rounded-ui-xl', 2, 'Dialogs'],
]
const SHADOWS = [
  ['--ui-shadow-xs', 'Fields and outlined buttons'],
  ['--ui-shadow-button', 'Solid buttons'],
  ['--ui-shadow-pop', 'Popups and menus'],
  ['--ui-shadow-modal', 'Dialogs'],
]

export function ThemingPage() {
  const [accent, setAccent] = useState('#0F766E')
  const [radius, setRadius] = useState('0.75rem')
  const [dark, setDark] = useState(false)

  return (
    <>
      <PageTitle title="Theme">Colors, corners and shadows are CSS variables. Change them once and every component follows.</PageTitle>

      <section className="mt-10">
        <Heading id="brand">Your brand</Heading>
        <p className="mt-1 text-[15px] leading-6 text-ui-ink-2">Pick a color and a corner, then copy the result into your main CSS file.</p>
        <div className="mt-3 overflow-hidden rounded-xl border border-ui-line">
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_17rem]">
            <div data-ui className={dark ? 'dark' : 'light'}>
              <div className="flex h-full flex-col justify-center gap-5 bg-ui-surface p-6 text-ui-ink sm:p-8" style={brandVars(accent, radius) as React.CSSProperties}>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary">Save changes</Button>
                  <Button variant="soft">Preview</Button>
                  <Button variant="outline">Cancel</Button>
                  <ProfileAvatar name="Elena Rostova" color="blue" shape="rounded" />
                </div>
                <TextInput label="Team name" defaultValue="Platform" containerClassName="max-w-sm" />
                <Checkbox variant="card" label="Require approval" description="A manager confirms each request." defaultChecked containerClassName="max-w-sm" />
                <Switch label="Notify members" labelPosition="right" defaultChecked />
              </div>
            </div>
            <div className="flex flex-col gap-4 border-t border-ui-line bg-ui-canvas p-4 lg:border-t-0 lg:border-l">
              <ColorPicker label="Accent color" size="sm" value={accent} onChange={setAccent} />
              <Select label="Corners" size="sm" options={RADIUS} value={radius} onChange={setRadius} />
              <Switch label="Dark mode" size="sm" checked={dark} onChange={setDark} />
            </div>
          </div>
          <CodeBlock plain code={brandCss(accent, radius)} />
        </div>
      </section>

      <section className="mt-14">
        <Heading id="colors">Colors</Heading>
        <p className="mt-1 max-w-[42rem] text-[15px] leading-6 text-ui-ink-2">
          <Text>
            {'Set the variable, such as `--ui-muted`, to change a color everywhere. Use the class of the same name to match it in your own markup: `bg-ui-muted`, `text-ui-ink-2`, `border-ui-line`.'}
          </Text>
        </p>
        {TOKENS.map(([title, about, tokens]) => (
          <div key={title} className="mt-7">
            <h3 className="text-base leading-6 font-semibold">{title}</h3>
            <p className="text-sm leading-5 text-ui-ink-2">{about}</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
              {tokens.map(([name, use]) => (
                <Specimen key={name} name={name} use={use}>
                  <span data-ui className="block h-12 rounded-lg ring-1 ring-ui-ink/10 ring-inset" style={{ background: `var(--ui-${name})` }} />
                </Specimen>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="mt-14">
        <Heading id="corners">Corners and shadows</Heading>
        <p className="mt-1 max-w-[42rem] text-[15px] leading-6 text-ui-ink-2">
          <Text>
            {'Set `--ui-radius` and every other corner follows from it. The four shadows are separate variables: set one to `none` for a flatter look.'}
          </Text>
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4">
          {CORNERS.map(([name, scale, use]) => (
            <Specimen key={name} name={name} use={use}>
              <span data-ui className="block h-14 bg-ui-accent-soft" style={{ borderRadius: `calc(var(--ui-radius) * ${scale})` }} />
            </Specimen>
          ))}
          {SHADOWS.map(([name, use]) => (
            <Specimen key={name} name={name} use={use}>
              <span data-ui className="block h-14 rounded-ui-lg bg-ui-raised" style={{ boxShadow: `var(${name})` }} />
            </Specimen>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <Heading id="scope">Theme one area</Heading>
        <p className="mt-1 max-w-[42rem] text-[15px] leading-6 text-ui-ink-2">
          Put a class on any wrapper to theme only what is inside it. Popups and dialogs opened from there match too.
        </p>
        <div className="mt-3 overflow-hidden rounded-xl">
          <CodeBlock
            code={`<section className="dark">
  {/* Everything in here is dark, whatever the page is */}
  <TextInput label="Search" />
</section>`}
          />
        </div>
      </section>
    </>
  )
}

function Specimen({ name, use, children }: { name: string; use: string; children: React.ReactNode }) {
  return (
    <li>
      {children}
      <code className="mt-2 block font-mono text-[13px] font-semibold">{name}</code>
      <span className="block text-[13px] leading-5 text-ui-ink-2">{use}</span>
    </li>
  )
}
