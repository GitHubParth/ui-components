import { useState } from 'react'
import { ChevronDown, ChevronRight, Search } from 'lucide-react'
import { Button, TextInput } from '@thepadhiar/ui-components'
import type { ComponentDoc, ExampleDoc, PropDoc, PropDocs } from '../data/types'
import { NATIVE } from '../data/native'
import { CodeBlock, CopyButton } from '../site/CodeBlock'
import { Playground } from '../site/Playground'
import { PropsTable } from '../site/PropsTable'
import { getExample } from '../site/registry'
import { Heading, PageTitle, Text } from '../site/Text'

/** Top to bottom in the order people need it: see it, adjust it, copy it, then examples, then props. */
export function ComponentPage({ doc, section }: { doc: ComponentDoc; section: string }) {
  return (
    <>
      <PageTitle title={doc.name}>{doc.summary}</PageTitle>
      <Playground doc={doc} />

      <section className="mt-12">
        <Heading id="examples">Examples</Heading>
        <p className="mt-1 max-w-[42rem] text-[15px] leading-6 text-ui-ink-2">
          <Text>{doc.usage}</Text>
        </p>
        {doc.examples.map((example) => (
          <Example key={example.id} slug={doc.slug} example={example} />
        ))}
      </section>

      <Props doc={doc} section={section} />

      {doc.keyboard && (
        <section className="mt-14">
          <Heading id="keyboard">Keyboard</Heading>
          <dl className="mt-3 divide-y divide-ui-line border-y border-ui-line text-sm leading-6">
            {doc.keyboard.map(([keys, action]) => (
              <div key={keys} className="grid gap-x-6 py-2.5 sm:grid-cols-[13rem_1fr]">
                <dt className="font-medium">{keys}</dt>
                <dd className="text-ui-ink-2">
                  <Text>{action}</Text>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </>
  )
}

function Example({ slug, example }: { slug: string; example: ExampleDoc }) {
  const [open, setOpen] = useState(false)
  const { Component, files } = getExample(slug, example.id)
  const codeId = `code-${slug}-${example.id}`
  const wide = slug === 'data-table' || slug === 'formik'

  return (
    <section className="mt-8">
      <h3 id={example.id} className="scroll-mt-20 text-base leading-6 font-semibold">
        {example.title}
      </h3>
      <p className="mt-0.5 text-[15px] leading-6 text-ui-ink-2">
        <Text>{example.description}</Text>
      </p>
      <div className="mt-3 overflow-hidden rounded-xl border border-ui-line bg-ui-surface">
        <div data-ui className={wide ? 'p-4 sm:p-6' : 'flex min-h-36 items-center justify-center px-4 py-8 sm:px-8'}>
          <Component />
        </div>
        <div className="flex justify-between border-t border-ui-line bg-ui-canvas px-2 py-1.5">
          <Button
            variant="ghost"
            size="xs"
            aria-expanded={open}
            aria-controls={codeId}
            onClick={() => setOpen(!open)}
            rightIcon={<ChevronDown className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />}
          >
            {open ? 'Hide code' : 'Show code'}
          </Button>
          {!open && <CopyButton text={files[0].code} />}
        </div>
        <div id={codeId} hidden={!open}>
          {open && <CodeBlock files={files} />}
        </div>
      </div>
    </section>
  )
}

interface Group {
  title: string
  description?: string
  entries: [string, PropDoc][]
  /** Rarely needed, so it starts closed. */
  folded: boolean
  /** Rows can be linked to. Shapes and native attributes may repeat a prop's name. */
  linked: boolean
}

function groupsOf(doc: ComponentDoc): Group[] {
  const group = (title: string, description: string | undefined, props: PropDocs, rest: Pick<Group, 'folded' | 'linked'>) => ({
    title,
    description,
    entries: Object.entries(props),
    ...rest,
  })
  // On a form field, the label is the first thing anyone sets.
  const groups = [...doc.groups].sort((a, b) => Number(b.title === 'Label and message') - Number(a.title === 'Label and message'))
  return [
    ...groups.map((g) => group(g.title, g.description, g.props, { folded: ['Styling', 'From Modal'].includes(g.title), linked: true })),
    ...(doc.types ?? []).map((t) =>
      group(`Shape of ${t.title}`, `What one \`${t.title}\` can hold. The type is exported, so you can import it.`, t.props, { folded: false, linked: false })
    ),
    ...(doc.native
      ? [
          group(
            'HTML attributes',
            `Anything not listed above goes to ${doc.native.receives}. These are the useful ones.${doc.slug === 'data-table' ? '' : ' A `ref` points there too.'}`,
            NATIVE[doc.native.element],
            { folded: true, linked: false }
          ),
        ]
      : []),
  ]
}

function Props({ doc, section }: { doc: ComponentDoc; section: string }) {
  const [filter, setFilter] = useState('')
  const query = filter.trim().toLowerCase()
  const groups = groupsOf(doc)
    .map((g) => ({ ...g, entries: g.entries.filter(([name]) => name.toLowerCase().includes(query)) }))
    .filter((g) => g.entries.length > 0)

  return (
    <section className="mt-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Heading id="props">Props</Heading>
        <TextInput
          containerClassName="w-full sm:w-56"
          size="sm"
          label="Filter props"
          hideLabel
          placeholder="Filter props"
          leftIcon={<Search />}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          clearable
        />
      </div>
      {groups.map((group, i) => {
        const table = <PropsTable slug={group.linked ? doc.slug : undefined} props={group.entries} marked={section} />
        const intro = group.description && (
          <p className="mt-0.5 mb-2 text-sm leading-6 text-ui-ink-2">
            <Text>{group.description}</Text>
          </p>
        )
        if (!group.folded) {
          return (
            <div key={group.title} className="mt-6">
              {(i > 0 || group.title !== 'Main props') && <h3 className="text-base leading-6 font-semibold">{group.title}</h3>}
              {intro}
              {table}
            </div>
          )
        }
        const linkedTo = group.linked && group.entries.some(([name]) => name === section)
        return (
          <details key={`${group.title}-${query !== '' || linkedTo}`} open={query !== '' || linkedTo} className="group mt-4 rounded-xl border border-ui-line bg-ui-surface px-4 open:pb-4">
            <summary className="-mx-4 flex cursor-pointer list-none items-center gap-2 rounded-xl px-4 py-3 text-[15px] leading-6 font-medium outline-none focus-visible:ring-2 focus-visible:ring-ui-accent [&::-webkit-details-marker]:hidden">
              <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-ui-ink-3 transition-transform duration-200 group-open:rotate-90" />
              <span className="shrink-0">{group.title}</span>
              <span className="min-w-0 truncate text-[13px] font-normal text-ui-ink-3">{group.entries.map(([name]) => name).join(', ')}</span>
            </summary>
            {intro}
            {table}
          </details>
        )
      })}
      {groups.length === 0 && <p className="mt-6 text-[15px] text-ui-ink-2">No prop has “{filter}” in its name.</p>}
    </section>
  )
}
