export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  const units = ['KB', 'MB', 'GB']
  let size = bytes / 1024
  let unit = 0
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024
    unit++
  }
  return `${parseFloat(size.toFixed(1))} ${units[unit]}`
}

/** Applies the `accept` attribute's rules. The browser does not check dropped files itself. */
export function matchesAccept(file: File, accept: string | undefined): boolean {
  if (!accept) return true
  const name = file.name.toLowerCase()
  return accept
    .split(',')
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith('.')) return name.endsWith(rule)
      if (rule.endsWith('/*')) return file.type.startsWith(rule.slice(0, -1))
      return rule === '*' || file.type === rule
    })
}

/** `image/*,.pdf` becomes `Images, PDF`. */
export function describeAccept(accept: string | undefined): string {
  if (!accept) return 'Any file'
  return accept
    .split(',')
    .map((rule) => rule.trim())
    .filter(Boolean)
    .map((rule) => {
      if (rule.startsWith('.')) return rule.slice(1).toUpperCase()
      const [kind, sub] = rule.split('/')
      return sub === '*' ? `${kind[0].toUpperCase()}${kind.slice(1)}s` : (sub ?? rule).toUpperCase()
    })
    .join(', ')
}
