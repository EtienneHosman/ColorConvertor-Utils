import type { ColorFormat } from "../types"

export const RgbFormat: ColorFormat = {
  id: 'rgb',
  label: 'RGB',
  placeholder: 'rgb(255, 0, 0) or rgba(255, 0, 0, 0.5)',

  detect(input) {
    return /^rgba?\(/i.test(input)
  },

  parse(input) {
    const match =
      /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i.exec(
        input,
      )

    if (!match) return null

    return {
      r: Number(match[1]),
      g: Number(match[2]),
      b: Number(match[3]),
      a: match[4] ? Number(match[4]) : 1,
    }
  },

  stringify({ r, g, b, a }) {
    if (a < 1) {
      return `rgba(${r}, ${g}, ${b}, ${+a.toFixed(3)})`
    }
    return `rgb(${r}, ${g}, ${b})`
  },
}
