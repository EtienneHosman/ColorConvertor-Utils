import { HexFormat } from './formats/hex'
import { RgbFormat } from './formats/rgb'
import { HslFormat } from './formats/hsl'
import { OklchFormat } from './formats/oklch'
import type { Color } from './types'

export const colorFormats = [
  HexFormat,
  RgbFormat,
  HslFormat,
  OklchFormat,
]

export function parseColor(input: string, formatId = 'auto'): Color | null {
  const trimmed = input.trim()
  if (!trimmed) return null

  const format = formatId === 'auto'
    ? colorFormats.find(f => f.detect(trimmed))
    : colorFormats.find(f => f.id === formatId)

  return format?.parse(trimmed) ?? null
}
