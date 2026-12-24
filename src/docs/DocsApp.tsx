import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { IconButton } from '@thepadhiar/ui-components'
import { CATEGORIES, COMPONENTS, GUIDES } from './data'
import { ComponentPage } from './pages/ComponentPage'
import { ComponentsPage } from './pages/ComponentsPage'
import { NotFoundPage, SetupPage, StylingPage } from './pages/Guides'
import { LandingPage } from './pages/LandingPage'
import { ThemingPage } from './pages/ThemingPage'
import { Logo } from './site/Logo'
import { OnThisPage } from './site/OnThisPage'
import { SearchDialog } from './site/SearchDialog'
import { useRoute } from './site/useRoute'
import { useTheme } from './site/useTheme'

const LINKS = [
  { slug: 'setup', name: 'Docs' },
  { slug: 'components', name: 'Components' },
  { slug: 'theming', name: 'Theme' },
]
const ORDER = [...GUIDES, ...COMPONENTS].map(({ slug, name }) => ({ slug, name }))

export function DocsApp() {
  const { page, section } = useRoute()
  const theme = useTheme()
  const [searching, setSearching] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const doc = COMPONENTS.find((c) => c.slug === page)
  const index = ORDER.findIndex((p) => p.slug === page)
  const home = page === ''
  const title = home ? 'React components for admin apps' : (ORDER[index]?.name ?? 'Not found')

  useEffect(() => {
    document.title = `${title} | UI Components`
  }, [title])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'k' || !(e.ctrlKey || e.metaKey)) return
      e.preventDefault()
      setSearching(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const menu = (
    <nav
      aria-label="Pages"
      onClick={(e) => (e.target as HTMLElement).closest('a') && setMenuOpen(false)}
      className={`ui-scroll z-30 overflow-y-auto bg-doc-ground py-6 max-lg:fixed max-lg:inset-0 max-lg:top-14 max-lg:px-5 lg:sticky lg:top-14 lg:-ml-2.5 lg:block lg:h-[calc(100svh-3.5rem)] lg:self-start ${menuOpen ? '' : 'hidden'}`}
    >
      <NavGroup title="Start here" items={GUIDES} page={page} />
      {CATEGORIES.map((category) => (
        <NavGroup key={category} title={category} items={COMPONENTS.filter((c) => c.category === category)} page={page} />
      ))}
    </nav>
  )

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.querySelector('main')?.focus()
        }}
        className="sr-only z-50 rounded-ui bg-ui-ink px-4 py-2 text-ui-canvas focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-ui-line bg-doc-ground">
        <div className={`mx-auto flex h-14 items-center gap-2 sm:gap-3 ${home ? 'max-w-[76rem] px-5 sm:px-8' : 'max-w-[90rem] px-4 sm:px-6'}`}>
          <IconButton
            className="-ml-2 size-10 lg:hidden"
            variant="ghost"
            icon={menuOpen ? <X /> : <Menu />}
            ariaLabel={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          />
          <a href="#/" className="flex shrink-0 items-center gap-2.5 text-base font-bold tracking-[-0.02em]">
            <Logo />
            UI Components
          </a>
          <nav aria-label="Main" className="ml-5 hidden items-center gap-1 lg:flex">
            {LINKS.map((link) => (
              <a
                key={link.slug}
                href={`#/${link.slug}`}
                aria-current={link.slug === page ? 'page' : undefined}
                className="rounded-ui-sm px-3 py-1.5 text-sm font-medium text-ui-ink-2 outline-none transition-colors hover:text-ui-ink focus-visible:ring-2 focus-visible:ring-ui-accent/50 aria-[current]:text-ui-ink"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setSearching(true)}
            className="ml-auto flex h-10 min-w-10 cursor-pointer items-center justify-center gap-2 rounded-ui text-sm text-ui-ink-3 outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ui-accent/30 sm:h-9 sm:w-72 sm:justify-start sm:border sm:border-ui-line-strong sm:bg-ui-field sm:px-3 sm:hover:border-ui-ink-3/60"
          >
            <Search aria-hidden="true" className="size-4" />
            <span className="max-sm:sr-only">Search components and props</span>
            <kbd className="ml-auto font-sans text-xs max-sm:hidden">Ctrl K</kbd>
          </button>
          <IconButton
            className="-mr-2 size-10 sm:size-9"
            variant="ghost"
            icon={theme.dark ? <Sun /> : <Moon />}
            tooltip={theme.dark ? 'Light mode' : 'Dark mode'}
            tooltipSide="bottom"
            onClick={theme.toggle}
          />
        </div>
      </header>

      {home ? (
        <>
          <div className="lg:hidden">{menu}</div>
          <main id="main" tabIndex={-1} className="outline-none">
            <LandingPage />
          </main>
        </>
      ) : (
        <div className="mx-auto grid max-w-[90rem] grid-cols-[minmax(0,1fr)] px-4 sm:px-6 lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[13.5rem_minmax(0,1fr)_10rem]">
          {menu}
  
          <main id="main" tabIndex={-1} key={page} className="mx-auto w-full max-w-[54rem] min-w-0 py-8 outline-none lg:py-10">
            {doc ? (
              <ComponentPage doc={doc} section={section} />
            ) : page === 'components' ? (
              <ComponentsPage />
            ) : page === 'setup' ? (
              <SetupPage />
            ) : page === 'theming' ? (
              <ThemingPage />
            ) : page === 'styling' ? (
              <StylingPage />
            ) : (
              <NotFoundPage page={page} onFind={() => setSearching(true)} />
            )}
            {index >= 0 && (
              <nav aria-label="Previous and next page" className="mt-16 flex justify-between gap-4 border-t border-ui-line pt-5 text-sm font-medium">
                <PageLink to={ORDER[index - 1]} back />
                <PageLink to={ORDER[index + 1]} />
              </nav>
            )}
          </main>
  
          <aside className="max-xl:hidden">
            <OnThisPage key={page} page={page} />
          </aside>
        </div>
      )}

      <SearchDialog isOpen={searching} onClose={() => setSearching(false)} />
    </div>
  )
}

function NavGroup({ title, items, page }: { title: string; items: { slug: string; name: string }[]; page: string }) {
  return (
    <div className="mb-5">
      <div className="mb-1 px-2.5 text-[13px] font-semibold">{title}</div>
      <ul>
        {items.map((item) => (
          <li key={item.slug}>
            <a
              href={`#/${item.slug}`}
              aria-current={item.slug === page ? 'page' : undefined}
              className="block rounded-ui-sm px-2.5 py-1.5 text-sm leading-5 text-ui-ink-2 outline-none transition-colors hover:bg-ui-muted hover:text-ui-ink focus-visible:ring-2 focus-visible:ring-ui-accent/50 max-lg:py-2.5 max-lg:text-[15px] aria-[current]:bg-ui-accent-soft aria-[current]:font-medium aria-[current]:text-ui-accent-ink"
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PageLink({ to, back }: { to?: { slug: string; name: string }; back?: boolean }) {
  if (!to) return <span />
  return (
    <a href={`#/${to.slug}`} className="inline-flex items-center gap-2 text-ui-ink-2 transition-colors hover:text-ui-ink">
      {back && <ArrowLeft aria-hidden="true" className="size-4" />}
      {to.name}
      {!back && <ArrowRight aria-hidden="true" className="size-4" />}
    </a>
  )
}
