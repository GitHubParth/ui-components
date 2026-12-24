# @thepadhiar/ui-components

React components for admin screens: form fields, dialogs, avatars and a data table. Styled with Tailwind CSS 4, typed in TypeScript, with light and dark mode and ready-made Formik fields.

**[Read the docs and try every component](https://thepadhiar-ui-components.vercel.app)**

## Set it up

You need React 18 or later and Tailwind CSS 4.

```bash
npm install @thepadhiar/ui-components lucide-react
```

Import the theme after Tailwind in your main CSS file. It holds the colors and animations, and tells Tailwind which classes the components use.

```css
@import "tailwindcss";
@import "@thepadhiar/ui-components/styles.css";
```

Then use a component. Everything except the Formik fields comes from the package root.

```tsx
import { useState } from 'react'
import { Mail } from 'lucide-react'
import { Button, Select, TextInput } from '@thepadhiar/ui-components'

const roles = [
  { value: 'admin', label: 'Org admin', description: 'Members, teams and roles' },
  { value: 'viewer', label: 'Viewer', description: 'Read only' },
]

export function InviteForm() {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('viewer')

  return (
    <form className="flex max-w-sm flex-col gap-4">
      <TextInput
        label="Work email"
        type="email"
        leftIcon={<Mail />}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Select label="Role" options={roles} value={role} onChange={setRole} />
      <Button type="submit" variant="primary">Send invite</Button>
    </form>
  )
}
```

## Read the docs

- **[Docs site](https://thepadhiar-ui-components.vercel.app).** Every component has a page with a live preview, controls to adjust it, code to copy, examples, and a table of every prop with its allowed values and default.
- **[COMPONENTS.md](./COMPONENTS.md).** The same reference as one long file.

## What is in it

| For | Use |
| --- | --- |
| Starting an action | `Button`, `IconButton` |
| Typing | `TextInput`, `TextArea` |
| Choosing from a list | `Select`, `MultiSelect` |
| Turning things on and off | `Checkbox`, `Switch` |
| Picking a date, time or color | `DatePicker`, `TimePicker`, `ColorPicker` |
| Attaching files | `FileUpload` |
| Short tasks and questions | `Modal`, `DialogModal`, `DeleteModal`, `InfoModal` |
| Showing people | `ProfileAvatar` |
| Records | `DataTable` |
| Formik forms | `Formik` in front of any input, such as `FormikTextInput` or `FormikDatePicker` |

## Formik fields

Every input also comes connected to Formik. These live in their own entry, so apps without Formik do not need it. Install `formik` and import from `/formik`:

```tsx
import { Form, Formik } from 'formik'
import { Button } from '@thepadhiar/ui-components'
import { FormikTextInput } from '@thepadhiar/ui-components/formik'

export function TeamForm() {
  return (
    <Formik
      initialValues={{ team: '' }}
      validate={(values) => (values.team ? {} : { team: 'Enter a team name.' })}
      onSubmit={(values) => console.log(values)}
    >
      <Form noValidate className="flex max-w-sm flex-col gap-4">
        <FormikTextInput name="team" label="Team" required />
        <Button type="submit" variant="primary">Save</Button>
      </Form>
    </Formik>
  )
}
```

## Dark mode

Light is the default. Put the class `dark` on `<html>`, or on any element, and everything inside switches.

```html
<html class="dark">
```

## Your brand

Colors, corners and shadows are CSS variables. Set them after the import and every component follows.

```css
:root {
  --ui-accent: #0f766e;
  --ui-accent-hover: #115e59;
  --ui-accent-soft: #ccfbf1;
  --ui-accent-ink: #115e59;
  --ui-radius: 0.75rem;
}
```

The Theme page of the docs site lists every variable and writes this block for you.

## Changing one component

- `className` goes on the main visible part. When one of your Tailwind classes conflicts with a built-in one, yours replaces it.
- Components with several parts take a class for each, such as `labelClassName` or `menuClassName`.
- Any other HTML attribute, event handler or `ref` reaches the element underneath.
- Pass `value` and `onChange` to hold the state yourself, or `defaultValue` to let the component hold it.
- Give a field a `name` and it is submitted with a plain HTML form.

## Tables with your own data source

`DataTable` searches, sorts, filters and pages in the browser. For data on a server, set `serverSide` and `totalCount`, and fetch in its change handlers. The functions it uses are exported too, so your own code can match its behavior:

```ts
import { filterRows, paginateRows, searchRows, sortRows } from '@thepadhiar/ui-components'

const found = sortRows(filterRows(searchRows(rows, columns, search), columns, filters), columns, sort)
const page = paginateRows(found, pageNumber, pageSize)
```

## Upgrading from 1.0.0

- Import `@thepadhiar/ui-components/styles.css`. It replaces the `@source` line and the shimmer keyframes in your CSS, so remove both.
- Import the Formik fields from `@thepadhiar/ui-components/formik`. They are no longer in the package root.
- Components now start in light mode. Add the class `dark` to `<html>` to keep the previous look.
- `size` on `TextInput` now sets the height (`sm`, `md` or `lg`). For the HTML attribute that sets the width in characters, use `htmlSize`.
- Where your classes used to be added next to the built-in ones, they now replace the ones they conflict with.

## Working on this repository

| Command | Does |
| --- | --- |
| `npm run dev` | Opens the docs site and reloads as you edit |
| `npm run build` | Checks types and builds the package into `dist` |
| `npm run build:docs` | Builds the docs site into `docs-dist`, for a host that sends every path to `index.html`. `vercel.json` sets this up on Vercel |
| `npm run docs:md` | Rewrites `COMPONENTS.md` |
| `npm run lint` | Checks the code style |

Each prop is described once, in `src/docs/data`. Those descriptions are checked against the component types, so a prop that is added or renamed without being documented fails the build.
