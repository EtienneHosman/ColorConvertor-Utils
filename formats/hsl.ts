import type { ColorFormat } from '../types'
import { hslToRgb, rgbToHsl } from '../convert/hsl'

export const HslFormat: ColorFormat = {
  id: 'hsl',
  label: 'HSL',
  placeholder: 'hsl(9, 100%, 60%)',

  detect(input) {
    return /^hsla?\(/i.test(input)
  },

  parse(input) {
    const match =
      /^hsla?\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%(?:\s*,\s*([\d.]+))?\s*\)$/i.exec(
        input
      )

    if (!match) return null

    const h = Number(match[1])
    const s = Number(match[2])
    const l = Number(match[3])
    const a = match[4] ? Number(match[4]) : 1

    return hslToRgb(h, s, l, a)
  },

  stringify(color) {
    const { r, g, b, a } = color
    const hsl = rgbToHsl(r, g, b)

    if (a < 1) {
      return `hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${+a.toFixed(3)})`
    }

    return `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`
  }
}
