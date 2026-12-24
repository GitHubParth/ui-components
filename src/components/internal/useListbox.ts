import { useRef, useState, type KeyboardEvent } from 'react'

interface ListItem {
  label: string
  disabled?: boolean
}

interface ListboxOptions<T extends ListItem> {
  items: T[]
  open: boolean
  setOpen: (open: boolean) => void
  onPick: (item: T) => void
  /** Index to highlight when the list opens. */
  initialIndex: () => number
  /** Type-to-jump. Turn off when a search box receives the typing. */
  typeahead: boolean
}

/** Keyboard model of a combobox: focus stays on one element and an "active" option moves. */
export function useListbox<T extends ListItem>({
  items,
  open,
  setOpen,
  onPick,
  initialIndex,
  typeahead,
}: ListboxOptions<T>) {
  const [activeIndex, setActiveIndex] = useState(-1)
  const typed = useRef({ text: '', at: 0 })

  const move = (from: number, step: 1 | -1) => {
    for (let n = 1; n <= items.length; n++) {
      const i = (from + step * n + items.length * n) % items.length
      if (!items[i].disabled) return setActiveIndex(i)
    }
  }

  const show = () => {
    const start = initialIndex()
    setActiveIndex(start >= 0 ? start : items.findIndex((i) => !i.disabled))
    setOpen(true)
  }

  const jumpTo = (key: string, at: number) => {
    const t = typed.current
    t.text = at - t.at > 600 ? key : t.text + key
    t.at = at
    const query = t.text.toLowerCase()
    const start = t.text.length === 1 ? activeIndex + 1 : Math.max(activeIndex, 0)
    for (let n = 0; n < items.length; n++) {
      const i = (start + n) % items.length
      if (!items[i].disabled && items[i].label.toLowerCase().startsWith(query)) return setActiveIndex(i)
    }
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault()
        show()
      }
      return
    }
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        return move(activeIndex, 1)
      case 'ArrowUp':
        e.preventDefault()
        return move(activeIndex < 0 ? 0 : activeIndex, -1)
      case 'Home':
      case 'End':
        if (!typeahead) return // the search box needs these to move its caret
        e.preventDefault()
        return e.key === 'Home' ? move(-1, 1) : move(items.length, -1)
      case 'Enter':
        e.preventDefault()
        if (items[activeIndex] && !items[activeIndex].disabled) onPick(items[activeIndex])
        return
      case 'Tab':
        return setOpen(false)
    }
    if (!typeahead || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return
    e.preventDefault()
    if (e.key === ' ') {
      if (items[activeIndex] && !items[activeIndex].disabled) onPick(items[activeIndex])
      return
    }
    jumpTo(e.key, e.timeStamp)
  }

  return { activeIndex, setActiveIndex, onKeyDown, show }
}
