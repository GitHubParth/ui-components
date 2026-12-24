import { useEffect, useSyncExternalStore } from 'react'

const subscribe = (notify: () => void) => {
  window.addEventListener('hashchange', notify)
  return () => window.removeEventListener('hashchange', notify)
}

/** `#/button/examples` is a section of the Button page, `#/button/variant` is one of its props. */
export function useRoute() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  const [page = '', section = ''] = hash.replace(/^#\/?/, '').split('/')

  useEffect(() => {
    const target = section && (document.getElementById(`prop-${section}`) ?? document.getElementById(section))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [page, section])

  return { page, section }
}
