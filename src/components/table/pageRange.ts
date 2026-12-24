/** Page buttons to show: first, last, the current page and its neighbours, `null` for a gap. */
export function pageRange(page: number, total: number): (number | null)[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const from = Math.max(2, Math.min(page - 1, total - 4))
  const to = Math.min(total - 1, Math.max(page + 1, 5))
  const middle = Array.from({ length: to - from + 1 }, (_, i) => from + i)
  return [1, ...(from > 2 ? [null] : []), ...middle, ...(to < total - 1 ? [null] : []), total]
}
