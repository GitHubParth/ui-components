import { useEffect, useState } from 'react'

/** Links to the headings that are on the page, following the scroll position. */
export function OnThisPage({ page }: { page: string }) {
  const [entries, setEntries] = useState<{ id: string; text: string }[]>([])
  const [current, setCurrent] = useState('')

  useEffect(() => {
    const headings = [...document.querySelectorAll<HTMLElement>('main [data-toc]')]
    const follow = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const passed = headings.filter((h) => h.getBoundingClientRect().top < 140)
      setCurrent((atEnd ? headings.at(-1) : (passed.at(-1) ?? headings[0]))?.id ?? '')
    }
    // Read once the page has rendered. Outside the effect body, as it sets state.
    const frame = requestAnimationFrame(() => {
      setEntries(headings.map((h) => ({ id: h.id, text: h.textContent ?? '' })))
      follow()
    })
    window.addEventListener('scroll', follow, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', follow)
    }
  }, [page])

  if (entries.length < 2) return null
  return (
    <nav aria-label="On this page" className="sticky top-14 py-10 text-[13px] leading-5">
      <div className="mb-1.5 font-semibold">On this page</div>
      {entries.map((e) => (
        <a
          key={e.id}
          href={`#/${page}/${e.id}`}
          aria-current={e.id === current || undefined}
          className="block py-1 text-ui-ink-2 transition-colors hover:text-ui-ink aria-[current]:font-medium aria-[current]:text-ui-accent-ink"
        >
          {e.text}
        </a>
      ))}
    </nav>
  )
}
