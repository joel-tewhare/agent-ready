const SIZES = new Set(['XS', 'S', 'M', 'L', 'XL'])

export function readBoundedString(value: unknown, max: number) {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  if (!trimmed || trimmed.length > max) return null
  return trimmed
}

export function readSize(value: unknown) {
  const size = readBoundedString(value, 4)
  if (!size || !SIZES.has(size)) return null
  return size
}

export function readBudget(value: unknown) {
  if (typeof value !== 'number' || !Number.isInteger(value)) return null
  if (value < 1 || value > 1000) return null
  return value
}

export function readProductId(value: unknown) {
  return readBoundedString(value, 40)
}
