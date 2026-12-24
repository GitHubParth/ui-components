import { useState } from 'react'
import { ArrowRight, MoreHorizontal, Pencil, Plus, Trash2 } from 'lucide-react'
import {
  Button,
  Checkbox,
  ColorPicker,
  DatePicker,
  IconButton,
  ProfileAvatar,
  Select,
  Switch,
  TextArea,
  TextInput,
} from '@thepadhiar/ui-components'
import { cn } from '../../components/internal/cn'
import { CATEGORIES, COMPONENTS } from '../data'
import { MembersScreen } from '../landing/MembersScreen'
import { brandCss, brandVars } from '../site/brand'
import { CodeBlock, CopyButton } from '../site/CodeBlock'
import { Logo } from '../site/Logo'

const INSTALL = 'npm install @thepadhiar/ui-components lucide-react'
const WRAP = 'mx-auto w-full max-w-[76rem] px-5 sm:px-8'
const roles = ['Org admin', 'Manager', 'Viewer'].map((r) => ({ value: r, label: r }))

/** What it is, what it looks like, what is in it, how to start. In that order. */
export function LandingPage() {
  return (
    <>
      <Hero />
      <Inside />
      <Start />
      <Theme />
      <Details />
      <Closing />
    </>
  )
}

function Hero() {
  return (
    <section className="border-b border-ui-line bg-ui-canvas pt-14 sm:pt-20">
      <div className={cn(WRAP, 'text-center')}>
        <h1 className="mx-auto max-w-[46rem] text-[2rem] leading-[1.12] font-bold tracking-[-0.035em] text-balance sm:text-5xl sm:leading-[1.08]">
          React components for building admin apps
        </h1>
        <p className="mx-auto mt-4 max-w-[36rem] text-base leading-7 text-pretty text-ui-ink-2 sm:text-lg">
          Buttons, form fields, dialogs and tables that already look good together. Install one package and start on your own screens.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button href="#/setup" variant="primary" size="lg">
            Get started
          </Button>
          <Button href="#/components" variant="outline" size="lg">
            Browse components
          </Button>
        </div>
      </div>
      <div className={cn(WRAP, 'mt-12 sm:mt-14')}>
        <MembersScreen />
      </div>
    </section>
  )
}

function SectionTitle({ title, children }: { title: string; children: string }) {
  return (
    <div className="max-w-[40rem]">
      <h2 className="text-2xl leading-tight font-bold tracking-[-0.025em] text-balance sm:text-[2rem]">{title}</h2>
      <p className="mt-2.5 text-base leading-7 text-pretty text-ui-ink-2">{children}</p>
    </div>
  )
}

/** One panel per group of components: the real thing on top, links to each page below. */
function Inside() {
  return (
    <section className={cn(WRAP, 'py-20 sm:py-28')}>
      <SectionTitle title="Everything an admin screen needs">
        {`${COMPONENTS.length} components in five groups. Open any of them to try it, copy the code and read about every prop.`}
      </SectionTitle>
      <div className="mt-10 grid gap-5 lg:grid-cols-6">
        <Panel category="Inputs" title="Form fields" text="Labels, hints and error messages are built in." className="lg:col-span-4">
          <div className="grid w-full gap-x-6 gap-y-5 sm:grid-cols-2">
            <TextInput label="Work email" defaultValue="elena@acme" error="Enter the full address, such as elena@acme.com." />
            <Select label="Role" options={roles} defaultValue="Manager" helperText="Decides what they can open." />
            <DatePicker label="Access ends" defaultValue="2027-03-31" clearable />
            <ColorPicker label="Team color" defaultValue="#2563EB" />
            <TextArea label="Note" rows={2} showCount maxLength={80} defaultValue="Covers for Priya in March." />
            <div className="flex flex-col justify-center gap-4">
              <Switch label="Two-factor sign-in" labelPosition="right" defaultChecked />
              <Checkbox label="Send a welcome email" defaultChecked />
            </div>
          </div>
        </Panel>
        <Panel category="Buttons" title="Buttons" text="One for every level of importance." className="lg:col-span-2">
          <div className="flex w-full flex-col items-center gap-5">
            <div className="flex flex-wrap justify-center gap-2.5">
              <Button variant="primary" leftIcon={<Plus />}>
                Add member
              </Button>
              <Button variant="outline">Export</Button>
              <Button variant="soft">Preview</Button>
              <Button variant="danger">Remove</Button>
            </div>
            <div className="flex gap-1.5">
              <IconButton variant="outline" icon={<Pencil />} tooltip="Edit" />
              <IconButton variant="outline" icon={<Trash2 />} tooltip="Delete" />
              <IconButton variant="outline" icon={<MoreHorizontal />} tooltip="More" />
            </div>
          </div>
        </Panel>
        <Panel category="Dialogs" title="Dialogs" text="For confirming, deleting and looking things up." className="lg:col-span-2">
          <div inert aria-hidden="true" className="w-full max-w-72 rounded-ui-xl bg-ui-surface p-5 shadow-ui-pop">
            <span className="flex size-10 items-center justify-center rounded-full bg-ui-danger-soft text-ui-danger-ink">
              <Trash2 className="size-5" />
            </span>
            <div className="mt-3 font-semibold">Delete this role?</div>
            <p className="mt-1 text-sm leading-5 text-ui-ink-2">Three members lose access. This cannot be undone.</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm">
                Cancel
              </Button>
              <Button variant="danger" size="sm">
                Delete
              </Button>
            </div>
          </div>
        </Panel>
        <Panel category="Display" title="People and tables" text="Search, sort, filter, select and page through rows." className="lg:col-span-2">
          <ul className="w-full divide-y divide-ui-line rounded-ui-lg border border-ui-line bg-ui-surface">
            {[
              ['Elena Rostova', 'Org admin', 'online'],
              ['Marcus Lee', 'Manager', 'away'],
              ['Amara Okafor', 'Viewer', 'offline'],
            ].map(([name, role, status], i) => (
              <li key={name} className="flex items-center gap-3 px-3.5 py-2.5">
                <ProfileAvatar name={name} src={i === 0 ? 'elena.svg' : undefined} size="sm" color="auto" showStatus status={status as 'online'} />
                <span className="text-sm font-medium">{name}</span>
                <span className="ml-auto text-[13px] text-ui-ink-3">{role}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel category="Forms" title="Formik fields" text="Every input, already connected to Formik." className="lg:col-span-2">
          <pre className="w-full overflow-hidden rounded-ui-lg border border-ui-line bg-ui-surface p-4 font-mono text-[13px] leading-6">
            {'<Formik …>\n  <FormikTextInput\n    name="email"\n    label="Work email"\n  />\n</Formik>'}
          </pre>
        </Panel>
      </div>
    </section>
  )
}

interface PanelProps {
  category: (typeof CATEGORIES)[number]
  title: string
  text: string
  className: string
  children: React.ReactNode
}

function Panel({ category, title, text, className, children }: PanelProps) {
  const items = COMPONENTS.filter((c) => c.category === category)
  return (
    <div className={cn('flex min-w-0 flex-col overflow-hidden rounded-2xl border border-ui-line bg-ui-surface', className)}>
      <div data-ui className="flex flex-1 items-center justify-center bg-ui-canvas p-5 sm:p-8">
        {children}
      </div>
      <div className="border-t border-ui-line p-5">
        <h3 className="text-base leading-6 font-semibold">{title}</h3>
        <p className="text-sm leading-6 text-ui-ink-2">{text}</p>
        <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-sm leading-6">
          {items.map((c) => (
            <li key={c.slug}>
              <a href={`#/${c.slug}`} className="font-medium text-ui-accent-ink underline-offset-4 hover:underline">
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const STEPS: { title: string; text: string; code: string; plain?: boolean }[] = [
  { title: 'Install the package', text: 'Works with React 18 and later, and Tailwind CSS 4.', code: INSTALL, plain: true },
  {
    title: 'Add the styles',
    text: 'One extra line in your main CSS file.',
    code: '@import "tailwindcss";\n@import "@thepadhiar/ui-components/styles.css";',
    plain: true,
  },
  {
    title: 'Use a component',
    text: 'Import it by name. Your editor suggests every prop.',
    code: `import { Button, TextInput } from '@thepadhiar/ui-components'

<TextInput label="Team name" placeholder="Platform" />
<Button variant="primary">Create team</Button>`,
  },
]

function Start() {
  return (
    <section className="border-y border-ui-line bg-ui-canvas py-20 sm:py-28">
      <div className={WRAP}>
        <SectionTitle title="Set up in three steps">No configuration file and no provider to wrap your app in.</SectionTitle>
        <ol className="mt-10 grid gap-x-10 gap-y-10 lg:grid-cols-[19rem_minmax(0,1fr)]">
          {STEPS.map((step) => (
            <li key={step.title} className="grid gap-x-10 gap-y-3 lg:col-span-2 lg:grid-cols-subgrid">
              <div>
                <h3 className="text-base leading-6 font-semibold">{step.title}</h3>
                <p className="text-[15px] leading-6 text-ui-ink-2">{step.text}</p>
              </div>
              <div className="min-w-0 self-start overflow-hidden rounded-xl">
                <CodeBlock code={step.code} plain={step.plain} />
              </div>
            </li>
          ))}
          <li className="grid gap-x-10 gap-y-3 lg:col-span-2 lg:grid-cols-subgrid">
            <div>
              <h3 className="text-base leading-6 font-semibold">See the result</h3>
              <p className="text-[15px] leading-6 text-ui-ink-2">This is what the code above draws.</p>
            </div>
            <div data-ui className="flex flex-wrap items-end gap-3 rounded-xl border border-ui-line bg-ui-surface p-5 sm:p-6">
              <TextInput label="Team name" placeholder="Platform" containerClassName="w-full sm:w-72" />
              <Button variant="primary">Create team</Button>
            </div>
          </li>
        </ol>
      </div>
    </section>
  )
}

const ACCENTS = [
  ['Blue', '#2563EB'],
  ['Teal', '#0F766E'],
  ['Green', '#15803D'],
  ['Red', '#BE123C'],
  ['Slate', '#334155'],
]
const CORNERS = [
  ['Square', '0rem'],
  ['Default', '0.5rem'],
  ['Round', '0.9rem'],
]

function Theme() {
  const [accent, setAccent] = useState('#0F766E')
  const [radius, setRadius] = useState('0.5rem')
  const [dark, setDark] = useState(false)

  return (
    <section className={cn(WRAP, 'py-20 sm:py-28')}>
      <SectionTitle title="Match your brand">
        Pick a color and a corner. Every component follows, in light and dark. Then paste the CSS into your project.
      </SectionTitle>
      <div className="mt-10 overflow-hidden rounded-2xl border border-ui-line">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-ui-line bg-ui-surface px-5 py-4">
          <div role="group" aria-label="Color" className="flex gap-1">
            {ACCENTS.map(([name, value]) => (
              <button
                key={value}
                type="button"
                aria-label={name}
                aria-pressed={value === accent}
                onClick={() => setAccent(value)}
                className="flex size-9 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ui-accent/40 aria-pressed:shadow-[inset_0_0_0_2px_var(--ui-ink)]"
              >
                <span className="size-6 rounded-full" style={{ background: value }} />
              </button>
            ))}
          </div>
          <div role="group" aria-label="Corners" className="flex rounded-ui bg-ui-muted p-0.5">
            {CORNERS.map(([name, value]) => (
              <button
                key={value}
                type="button"
                aria-pressed={value === radius}
                onClick={() => setRadius(value)}
                className="h-8 cursor-pointer rounded-ui-sm px-3 text-sm text-ui-ink-2 outline-none focus-visible:ring-2 focus-visible:ring-ui-accent aria-pressed:bg-ui-raised aria-pressed:font-medium aria-pressed:text-ui-ink aria-pressed:shadow-ui-xs"
              >
                {name}
              </button>
            ))}
          </div>
          <Switch label="Dark mode" labelPosition="right" checked={dark} onChange={setDark} containerClassName="w-auto" />
        </div>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div data-ui className={dark ? 'dark' : 'light'}>
            <div style={brandVars(accent, radius) as React.CSSProperties} className="flex h-full items-center justify-center bg-ui-canvas p-5 text-ui-ink sm:p-10">
              <div className="w-full max-w-sm rounded-ui-xl border border-ui-line bg-ui-surface p-6">
                <div className="text-base font-semibold">New team</div>
                <div className="mt-4 flex flex-col gap-4">
                  <TextInput label="Name" defaultValue="Platform" />
                  <Select label="Default role" options={roles} defaultValue="Viewer" />
                  <Checkbox label="Require approval to join" defaultChecked />
                </div>
                <div className="mt-6 flex justify-end gap-2">
                  <Button variant="outline">Cancel</Button>
                  <Button variant="primary">Create team</Button>
                </div>
              </div>
            </div>
          </div>
          <div className="grid min-w-0 bg-doc-code [&>div]:flex [&>div]:min-w-0 [&>div]:items-center">
            <CodeBlock plain code={brandCss(accent, radius)} />
          </div>
        </div>
      </div>
    </section>
  )
}

const DETAILS = [
  ['Works from the keyboard', 'Menus, calendars, tables and dialogs can all be used without a mouse. Each page lists the keys.'],
  ['Typed props', 'Written in strict TypeScript, so your editor completes prop names and values and flags mistakes.'],
  ['Dark mode', 'Put one class on the page, or on a single section, and everything inside switches.'],
  ['Your classes win', 'Pass any Tailwind class. When it conflicts with a built-in one, yours is used.'],
  ['Any HTML attribute', 'Events, data attributes, refs and the rest go straight to the element underneath.'],
  ['Plain forms or Formik', 'Fields submit with a normal HTML form. If you use Formik, there is a connected version of each.'],
]

function Details() {
  return (
    <section className="border-t border-ui-line py-20 sm:py-28">
      <div className={WRAP}>
        <SectionTitle title="The details are taken care of">These hold for every component in the package.</SectionTitle>
        <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {DETAILS.map(([title, text]) => (
            <div key={title}>
              <dt className="text-base leading-6 font-semibold">{title}</dt>
              <dd className="mt-1 text-[15px] leading-6 text-ui-ink-2">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Closing() {
  return (
    <>
      <section className="dark bg-doc-code py-16 text-ui-ink sm:py-20">
        <div className={cn(WRAP, 'flex flex-wrap items-center justify-between gap-x-10 gap-y-6')}>
          <div className="min-w-0 max-w-full">
            <h2 className="text-2xl leading-tight font-bold tracking-[-0.025em] sm:text-[2rem]">Build your first screen</h2>
            <div className="mt-4 flex max-w-full items-center gap-2 rounded-ui border border-ui-line-strong py-1.5 pr-1.5 pl-3.5">
              <code className="min-w-0 truncate font-mono text-[13px]">{INSTALL}</code>
              <CopyButton text={INSTALL} />
            </div>
          </div>
          <Button href="#/setup" variant="primary" size="lg" rightIcon={<ArrowRight />}>
            Read the setup guide
          </Button>
        </div>
      </section>
      <footer className={cn(WRAP, 'grid gap-10 py-14 text-sm sm:grid-cols-[1fr_auto] sm:gap-20')}>
        <div className="flex items-center gap-2.5 self-start text-base font-bold tracking-[-0.02em]">
          <Logo />
          UI Components
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-8 sm:grid-cols-3">
          <FooterList title="Docs" links={[['Set up', 'setup'], ['Theme', 'theming'], ['Customize', 'styling']]} />
          <FooterList title="Popular" links={[['Button', 'button'], ['TextInput', 'text-input'], ['DataTable', 'data-table']]} />
          <FooterList title="More" links={[['All components', 'components'], ['Modal', 'modal'], ['Formik fields', 'formik']]} />
        </nav>
      </footer>
    </>
  )
}

function FooterList({ title, links }: { title: string; links: [name: string, slug: string][] }) {
  return (
    <div>
      <div className="font-semibold">{title}</div>
      <ul className="mt-2">
        {links.map(([name, slug]) => (
          <li key={slug}>
            <a href={`#/${slug}`} className="block py-1 text-ui-ink-2 transition-colors hover:text-ui-ink">
              {name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
