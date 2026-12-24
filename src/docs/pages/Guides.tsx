import type React from 'react'
import { Button } from '@thepadhiar/ui-components'
import { CodeBlock } from '../site/CodeBlock'
import { Heading, PageTitle, Text } from '../site/Text'

interface Part {
  title: string
  text: string
  code: string
  plain?: boolean
}

const idOf = (title: string) => title.toLowerCase().replace(/\W+/g, '-')

function Parts({ parts, ordered }: { parts: Part[]; ordered?: boolean }) {
  const List = ordered ? 'ol' : 'ul'
  return (
    <List className="mt-10 flex flex-col gap-10">
      {parts.map((part) => (
        <li key={part.title}>
          <Heading id={idOf(part.title)}>{part.title}</Heading>
          <p className="mt-1 max-w-[42rem] text-[15px] leading-6 text-ui-ink-2">
            <Text>{part.text}</Text>
          </p>
          <div className="mt-3 overflow-hidden rounded-xl">
            <CodeBlock plain={part.plain} code={part.code} />
          </div>
        </li>
      ))}
    </List>
  )
}

const SETUP: Part[] = [
  {
    title: 'Install it',
    text: 'You need React 18 or later and Tailwind CSS 4. If you build forms with Formik, install `formik` too and import the ready-made fields from `@thepadhiar/ui-components/formik`.',
    plain: true,
    code: 'npm install @thepadhiar/ui-components lucide-react',
  },
  {
    title: 'Add the styles',
    text: 'Import the theme after Tailwind in your main CSS file. It holds the colors and animations, and tells Tailwind which classes the components use.',
    plain: true,
    code: '@import "tailwindcss";\n@import "@thepadhiar/ui-components/styles.css";',
  },
  {
    title: 'Use a component',
    text: 'Import from the package root. Pass `value` and `onChange` to hold the state yourself, or only `defaultValue` to let the component hold it.',
    code: `import { useState } from 'react'
import { Button, TextInput } from '@thepadhiar/ui-components'

export function InviteForm() {
  const [email, setEmail] = useState('')

  return (
    <form className="flex flex-col gap-4">
      <TextInput
        label="Work email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Button type="submit" variant="primary">Send invite</Button>
    </form>
  )
}`,
  },
  {
    title: 'Turn on dark mode',
    text: 'Light is the default. Put the class `dark` on `<html>`, or on any element, and everything inside switches.',
    code: '<html className="dark">',
  },
]

export function SetupPage() {
  return (
    <>
      <PageTitle title="Set it up">Install the package, add two lines of CSS and import what you need. Dark mode is one class.</PageTitle>
      <Parts ordered parts={SETUP} />
    </>
  )
}

const CUSTOMIZE: Part[] = [
  {
    title: 'Your classes win',
    text: '`className` lands on the main visible part of every component. When a Tailwind class of yours conflicts with a built-in one, yours replaces it. You never need `!important`.',
    code: `// The built-in radius and height are dropped, not overridden
<Button className="h-12 rounded-full">Continue</Button>`,
  },
  {
    title: 'Reach every part',
    text: 'Components with several parts take one class prop per part. Each page lists them under Styling.',
    code: `<TextInput
  label="Search"
  containerClassName="max-w-sm"
  labelClassName="text-ui-ink-3"
  inputClassName="rounded-full"
/>`,
  },
  {
    title: 'Pass any HTML attribute',
    text: 'Whatever a component does not use itself goes to the element underneath: events, `data-*`, `aria-*`, `style`, `autoComplete` and so on. A `ref` points to that element too.',
    code: `<TextInput
  ref={inputRef}
  label="One-time code"
  autoComplete="one-time-code"
  inputMode="numeric"
  maxLength={6}
  data-testid="otp"
  onKeyDown={handleKeys}
/>`,
  },
  {
    title: 'Hold the state, or don’t',
    text: 'With `value` and `onChange` you own the state. With `defaultValue` (or `defaultChecked`) the component keeps it, and `onChange` still tells you about changes.',
    code: `// You own the state
<Select label="Role" options={roles} value={role} onChange={setRole} />

// The component owns it
<Select label="Role" options={roles} defaultValue="viewer" />`,
  },
  {
    title: 'Use plain HTML forms',
    text: 'Give a field a `name` and it takes part in a native form submission, including the date, color, select and switch fields.',
    code: `<form action="/members" method="post">
  <TextInput name="email" label="Email" />
  <Select name="role" label="Role" options={roles} />
  <DatePicker name="expires" label="Access expires" />
  <Button type="submit">Add member</Button>
</form>`,
  },
]

export function StylingPage() {
  return (
    <>
      <PageTitle title="Change one component">What you can pass to any component, and how to restyle it without touching the theme.</PageTitle>
      <Parts parts={CUSTOMIZE} />
    </>
  )
}

export function NotFoundPage({ page, onFind }: { page: string; onFind: () => void }): React.ReactNode {
  return (
    <>
      <PageTitle title="No such page">{`Nothing here is called \`${page}\`. Pick a component from the menu, or search for what you need.`}</PageTitle>
      <div className="mt-5">
        <Button variant="primary" onClick={onFind}>
          Search the docs
        </Button>
      </div>
    </>
  )
}
