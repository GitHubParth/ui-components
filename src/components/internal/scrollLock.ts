let locks = 0
let restore = { overflow: '', paddingRight: '' }

/** Stops the page scrolling. Counted, so closing an inner modal does not unlock an outer one. */
export function lockScroll(): () => void {
  const { body, documentElement } = document
  if (locks++ === 0) {
    const scrollbar = window.innerWidth - documentElement.clientWidth
    restore = { overflow: body.style.overflow, paddingRight: body.style.paddingRight }
    body.style.overflow = 'hidden'
    // Fill the gap the scrollbar leaves, so the page does not jump sideways.
    if (scrollbar > 0) {
      body.style.paddingRight = `${parseFloat(getComputedStyle(body).paddingRight) + scrollbar}px`
    }
  }
  return () => {
    if (--locks > 0) return
    body.style.overflow = restore.overflow
    body.style.paddingRight = restore.paddingRight
  }
}
