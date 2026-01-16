import type { Color } from '../types'

export function oklchToRgb(
  l: number,
  c: number,
  h: number,
  a: number = 1
): Color {
  const hr = (h * Math.PI) / 180
  const ac = c * Math.cos(hr)
  const bc = c * Math.sin(hr)

  // OKLAB to LMS
  const L = l / 100
  const l_ = L + 0.3963377774 * ac + 0.2158037573 * bc
  const m_ = L - 0.1055613458 * ac - 0.0638541728 * bc
  const s_ = L - 0.0894841775 * ac - 1.2914855480 * bc

  const l3 = l_ ** 3
  const m3 = m_ ** 3
  const s3 = s_ ** 3

  // LMS to Linear RGB
  const r = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3
  const g = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3
  const b = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3

  // Linear to sRGB
  const toSrgb = (v: number) =>
    v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055

  return {
    r: Math.round(Math.min(1, Math.max(0, toSrgb(r))) * 255),
    g: Math.round(Math.min(1, Math.max(0, toSrgb(g))) * 255),
    b: Math.round(Math.min(1, Math.max(0, toSrgb(b))) * 255),
    a,
  }
}


export function rgbToOklch(r: number, g: number, b: number): {l: number, c: number, h: number} {
  const toLinear = (v: number) => {
    v /= 255
    return v <= 0.04045
      ? v / 12.92
      : Math.pow((v + 0.055) / 1.055, 2.4)
  }

  const lr = toLinear(r)
  const lg = toLinear(g)
  const lb = toLinear(b)

  // Linear RGB to LMS
  const l = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb
  const m = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb
  const s = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb

  const l_ = Math.cbrt(l)
  const m_ = Math.cbrt(m)
  const s_ = Math.cbrt(s)

  // LMS to OKLAB
  const L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_
  const a = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_
  const b_ = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_

  const c = Math.sqrt(a * a + b_ * b_)
  const h = (Math.atan2(b_, a) * 180) / Math.PI

  return {
    l: Math.round(L * 100),
    c: Number(c.toFixed(4)),
    h: (h + 360) % 360,
  }
}
