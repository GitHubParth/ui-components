/** The variables that turn one accent color and one corner radius into a theme. */
export const brandVars = (accent: string, radius: string) => ({
  '--ui-accent': accent,
  '--ui-accent-hover': `color-mix(in oklab, ${accent} 85%, black)`,
  '--ui-accent-soft': `color-mix(in oklab, ${accent} 14%, transparent)`,
  '--ui-accent-ink': `color-mix(in oklab, ${accent} 75%, var(--ui-ink))`,
  '--ui-radius': radius,
})

export const brandCss = (accent: string, radius: string) =>
  `:root {\n${Object.entries(brandVars(accent, radius)).map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}`
