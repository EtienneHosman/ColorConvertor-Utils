import type { ColorFormat } from '../types'
import { oklchToRgb, rgbToOklch } from '../convert/oklch'

export const OklchFormat: ColorFormat = {
  id: 'oklch',
  label: 'OKLCH',
  placeholder: 'oklch(62% 0.21 28 / 0.5)',

  detect(input) {
    return /^oklch\(/i.test(input)
  },

  parse(input) {
    const match =
      /^oklch\(\s*(\d+(?:\.\d+)?)%\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\s*\)$/i.exec(
        input
      )

    if (!match) return null

    const l = Number(match[1])
    const c = Number(match[2])
    const h = Number(match[3])
    const a = match[4] ? Number(match[4]) : 1

    return oklchToRgb(l, c, h, a)
  },

  stringify(color) {
    const { l, c, h } = rgbToOklch(color.r, color.g, color.b)

    return color.a < 1
      ? `oklch(${l}% ${c} ${h} / ${+color.a.toFixed(3)})`
      : `oklch(${l}% ${c} ${h})`
  },
}
