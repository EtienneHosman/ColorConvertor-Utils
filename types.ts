export interface Color {
  r: number
  g: number
  b: number
  a: number
}

export interface ColorFormat {
  id: string
  label: string
  placeholder: string

  detect: (input: string) => boolean
  parse: (input: string) => Color | null
  stringify: (color: Color) => string
}
