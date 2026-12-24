export interface HSV {
  h: number
  s: number
  v: number
}

/** Accepts `#abc`, `abc`, `#aabbcc`, `aabbcc`; returns `#AABBCC` or null. */
export function normalizeHex(input: string): string | null {
  const raw = input.trim().replace(/^#/, '')
  if (/^[0-9a-f]{3}$/i.test(raw)) return `#${[...raw].map((c) => c + c).join('')}`.toUpperCase()
  return /^[0-9a-f]{6}$/i.test(raw) ? `#${raw}`.toUpperCase() : null
}

export function hexToHsv(hex: string): HSV {
  const n = parseInt((normalizeHex(hex) ?? '#000000').slice(1), 16)
  const r = (n >> 16) / 255
  const g = ((n >> 8) & 255) / 255
  const b = (n & 255) / 255
  const max = Math.max(r, g, b)
  const d = max - Math.min(r, g, b)
  let h = 0
  if (d) {
    if (max === r) h = ((g - b) / d + 6) % 6
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
  }
  return { h: h * 60, s: max ? d / max : 0, v: max }
}

export function hsvToHex({ h, s, v }: HSV): string {
  const channel = (n: number) => {
    const k = (n + h / 60) % 6
    const value = v - v * s * Math.max(0, Math.min(k, 4 - k, 1))
    return Math.round(value * 255).toString(16).padStart(2, '0')
  }
  return `#${channel(5)}${channel(3)}${channel(1)}`.toUpperCase()
}

/** Black or white, whichever is easier to see on `hex`. */
export function readableOn(hex: string): string {
  const n = parseInt((normalizeHex(hex) ?? '#000000').slice(1), 16)
  const luma = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)
  return luma > 160 ? '#0F172A' : '#FFFFFF'
}
