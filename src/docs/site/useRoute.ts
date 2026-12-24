import { useEffect, useSyncExternalStore } from 'react'

const parse = (path: string) => {
  const [page = '', section = ''] = path.replace(/^\//, '').split('/')
  return { page, section }
}

const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

function scrollToSection(section: string) {
  const target = section && (document.getElementById(`prop-${section}`) ?? document.getElementById(section))
  if (target) target.scrollIntoView()
  else window.scrollTo(0, 0)
}

/** Opens a page of the site without reloading it. */
export function navigate(path: string) {
  if (path === window.location.pathname) return scrollToSection(parse(path).section)
  window.history.pushState(null, '', path)
  notify()
}

/** Lets plain `<a href="/button">` links work without a reload. New tabs, downloads and other sites are left alone. */
function onLinkClick(e: MouseEvent) {
  const link = e.target instanceof Element ? e.target.closest('a') : null
  if (!link || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
  if (link.origin !== window.location.origin || link.hash || link.hasAttribute('download') || (link.target && link.target !== '_self')) return
  e.preventDefault()
  navigate(link.pathname)
}

// Links shared before the site had real paths, such as `/#/button/variant`.
if (window.location.hash.startsWith('#/')) window.history.replaceState(null, '', window.location.hash.slice(1))

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  window.addEventListener('popstate', notify)
  document.addEventListener('click', onLinkClick)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('popstate', notify)
    document.removeEventListener('click', onLinkClick)
  }
}

/** `/button/examples` is a section of the Button page, `/button/variant` is one of its props. */
export function useRoute() {
  const { page, section } = parse(useSyncExternalStore(subscribe, () => window.location.pathname))
  useEffect(() => scrollToSection(section), [page, section])
  return { page, section }
}
