import type { ColorFormat } from '../types'

export const HexFormat: ColorFormat = {
  id: 'hex',
  label: 'HEX',
  placeholder: '#ff5733, #fff, #ff573380',

  detect(input) {
    return /^#([A-Fa-f0-9]{3,4}|[A-Fa-f0-9]{6}|[A-Fa-f0-9]{8})$/.test(input)
  },

  parse(input) {
    let hex = input.replace('#', '')

    if (hex.length === 3 || hex.length === 4) {
      hex = hex
        .split('')
        .map(c => c + c)
        .join('')
    }

    if (hex.length !== 6 && hex.length !== 8) return null

    const r = parseInt(hex.slice(0, 2), 16)
    const g = parseInt(hex.slice(2, 4), 16)
    const b = parseInt(hex.slice(4, 6), 16)
    const a =
      hex.length === 8
        ? parseInt(hex.slice(6, 8), 16) / 255
        : 1

    if (isNaN(r) || isNaN(g) || isNaN(b) || isNaN(a)) {
      return null
    }

    return { r, g, b, a }
  },

  stringify({ r, g, b, a }) {
    if (a < 1) {
      const alpha = Math.round(a * 255)
        .toString(16)
        .padStart(2, '0')

      return (
        '#' +
        ((1 << 24) + (r << 16) + (g << 8) + b)
          .toString(16)
          .slice(1)
          .toUpperCase() +
        alpha.toUpperCase()
      )
    }

    return (
      '#' +
      ((1 << 24) + (r << 16) + (g << 8) + b)
        .toString(16)
        .slice(1)
        .toUpperCase()
    )
  },
}
