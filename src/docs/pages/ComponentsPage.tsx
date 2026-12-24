import { CATEGORIES, COMPONENTS } from '../data'
import type { ComponentDoc } from '../data/types'
import { PLAYGROUNDS } from '../playgrounds'
import { startingValues, toProps } from '../site/playgroundModel'
import { Heading, PageTitle } from '../site/Text'

/** A gallery: pick a component by how it looks. */
export function ComponentsPage() {
  return (
    <>
      <PageTitle title="Components">Pick one to try it out, copy the code and see every prop.</PageTitle>

      {CATEGORIES.map((category) => (
        <section key={category} className="mt-12">
          <Heading id={category.toLowerCase()}>{category}</Heading>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
            {COMPONENTS.filter((c) => c.category === category).map((c) => (
              <Card key={c.slug} doc={c} />
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}

function Card({ doc }: { doc: ComponentDoc }) {
  const def = PLAYGROUNDS[doc.slug]
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-xl border border-ui-line bg-ui-surface transition-[border-color,box-shadow] duration-200 hover:border-ui-line-strong hover:shadow-ui-pop has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-ui-accent/40">
      <div inert aria-hidden="true" data-ui className="flex h-48 items-center justify-center overflow-hidden bg-ui-canvas p-6">
        {def.card ?? def.render(toProps(def, startingValues(doc, def)))}
      </div>
      <div className="border-t border-ui-line px-4 py-3">
        <h3 className="text-[15px] leading-6 font-semibold">
          <a href={`#/${doc.slug}`} className="outline-none after:absolute after:inset-0">
            {doc.name}
          </a>
        </h3>
        <p className="text-sm leading-5 text-ui-ink-2">{def.job}</p>
      </div>
    </li>
  )
}
