import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'

export function hashSecret(value: string) {
  return createHash('sha256').update(value).digest('hex')
}

export function generateToken() {
  return randomBytes(32).toString('base64url')
}

export function secretsMatch(left: string, right: string) {
  const leftHash = Buffer.from(hashSecret(left))
  const rightHash = Buffer.from(hashSecret(right))
  return timingSafeEqual(leftHash, rightHash)
}

export function isExpired(expiresAt: string, now = new Date()) {
  return new Date(expiresAt).getTime() <= now.getTime()
}

export function expiryFromNow(minutes: number, now = new Date()) {
  return new Date(now.getTime() + minutes * 60_000).toISOString()
}
