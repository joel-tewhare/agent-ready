export function isReferralVisit(search: string) {
  const params = new URLSearchParams(search)
  return params.get('utm_source') === 'chatgpt.com'
}

export function formatNzd(value: number) {
  return `NZ$${value}`
}

export function formatCheckedAt(value: string) {
  return new Date(value).toLocaleString('en-NZ', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export function outcomeLabel(outcome: string) {
  if (outcome === 'matched') return 'Matched'
  if (outcome === 'unmatched') return 'Did not match'
  if (outcome === 'unknown') return 'Unknown'
  return 'Recorded'
}
