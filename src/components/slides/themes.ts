// Colours for the generated case study slides. Each project has a colour family matching the tint behind its pages.
// The slides are deep and dark with white text when the site is in light mode, and light when the site is in dark mode,
// so they always stand out from the page.
export type SlidePalette = 'teal' | 'rose' | 'amber' | 'violet' | 'blue'

interface Look {
  bg: string
  /** Headings and lead text. */
  fg: string
  /** Body text. */
  muted: string
  /** Section labels and numbers. */
  accent: string
}

export const SLIDE_FONT = "'Avenir Next', Avenir, 'Helvetica Neue', system-ui, sans-serif"

export const SLIDE_PALETTES: Record<SlidePalette, { light: Look; dark: Look }> = {
  teal: {
    light: { bg: '#0E2F33', fg: '#FFFFFF', muted: '#FFFFFF', accent: '#5ED6B9' },
    dark: { bg: '#D5EDEF', fg: '#0F3B40', muted: '#2F5E63', accent: '#0B8584' },
  },
  rose: {
    light: { bg: '#3A1220', fg: '#FFFFFF', muted: '#FFFFFF', accent: '#FF7A9A' },
    dark: { bg: '#FBDDE4', fg: '#4A1424', muted: '#7A3A4C', accent: '#D6335A' },
  },
  amber: {
    light: { bg: '#3A2408', fg: '#FFFFFF', muted: '#FFFFFF', accent: '#FFB43A' },
    dark: { bg: '#FBE6C8', fg: '#4A2C08', muted: '#7A5326', accent: '#D97F0A' },
  },
  blue: {
    light: { bg: '#101B3B', fg: '#FFFFFF', muted: '#FFFFFF', accent: '#6FA8FF' },
    dark: { bg: '#DCEBFA', fg: '#12305C', muted: '#3C5D8F', accent: '#2F7BEA' },
  },
  violet: {
    light: { bg: '#231A45', fg: '#FFFFFF', muted: '#FFFFFF', accent: '#A98BFF' },
    dark: { bg: '#E5DAFB', fg: '#2B1A5E', muted: '#5B4A92', accent: '#7A4DFF' },
  },
}

/** Which colour family each project's slides use, matching the tint behind its pages. */
export const PALETTE_BY_SLUG: Record<string, SlidePalette> = {
  'performance-culture-quadrant': 'teal',
  'heatmap-survey-comparisons': 'rose',
  'sensitive-comments-management': 'amber',
  'design-sandbox': 'violet',
  'insights-explorer': 'blue',
}

/** Both looks as CSS variables; the .slide-themed rule in globals.css picks one by the site's theme. */
export function paletteVars(palette: SlidePalette): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const [mode, key] of [['light', 'l'], ['dark', 'd']] as const) {
    const look = SLIDE_PALETTES[palette][mode]
    vars[`--sl-bg-${key}`] = look.bg
    vars[`--sl-fg-${key}`] = look.fg
    vars[`--sl-muted-${key}`] = look.muted
    vars[`--sl-accent-${key}`] = look.accent
  }
  return vars
}
