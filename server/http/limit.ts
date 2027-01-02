const windows = new Map<string, { count: number; resetAt: number }>()

export function consumeLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now()
  const current = windows.get(key)
  if (!current || current.resetAt <= now) {
    windows.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }
  if (current.count >= limit) return false
  current.count += 1
  return true
}

export function resetLimits() {
  windows.clear()
}
