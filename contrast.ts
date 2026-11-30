import type { Color } from './types'

const WHITE: Color = { r: 255, g: 255, b: 255, a: 1 }

// Lays a see-through colour over an opaque one, giving the opaque colour the eye ends up seeing
export function composite(top: Color, bottom: Color): Color {
  const mix = (t: number, b: number) => t * top.a + b * (1 - top.a)
  return { r: mix(top.r, bottom.r), g: mix(top.g, bottom.g), b: mix(top.b, bottom.b), a: 1 }
}

// sRGB channel (0-255) to linear light, as WCAG 2 defines it
function linear(value: number): number {
  const s = value / 255
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}

// WCAG 2 relative luminance of an opaque colour: 0 is black, 1 is white
export function luminance({ r, g, b }: Color): number {
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
}

// WCAG 2 contrast ratio, from 1 (no contrast) to 21 (black on white).
// A see-through background is assumed to sit on white, and see-through text on that background
export function contrastRatio(text: Color, background: Color): number {
  const solidBackground = composite(background, WHITE)
  const a = luminance(composite(text, solidBackground))
  const b = luminance(solidBackground)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

// The WCAG 2 success criteria a colour pair can meet, with the ratio each one asks for
export const WCAG_CHECKS = [
  { id: 'aaNormal', min: 4.5 },
  { id: 'aaaNormal', min: 7 },
  { id: 'aaLarge', min: 3 },
  { id: 'aaaLarge', min: 4.5 },
  { id: 'ui', min: 3 },
] as const

export function wcagResults(ratio: number) {
  return WCAG_CHECKS.map(check => ({ ...check, pass: ratio >= check.min }))
}

// Cut off rather than round, so 4.499 never reads as a passing 4.5
export function formatRatio(ratio: number): string {
  return `${(Math.floor(ratio * 100) / 100).toFixed(2)}:1`
}
