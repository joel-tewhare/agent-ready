import { describe, expect, it } from 'vitest'

import { isReferralVisit } from './presentation.ts'

describe('referral presentation signal', () => {
  it('treats utm_source=chatgpt.com as a presentation signal only', () => {
    expect(isReferralVisit('?utm_source=chatgpt.com')).toBe(true)
    expect(isReferralVisit('?utm_source=newsletter')).toBe(false)
    expect(isReferralVisit('')).toBe(false)
  })
})
