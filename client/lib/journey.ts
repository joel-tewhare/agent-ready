const sessionKey = 'agent-ready.sessionId'
const evidenceKey = 'agent-ready.evidenceId'
const guidedPathKey = 'agent-ready.guidedPath'

export function rememberResearch(sessionId: string, evidenceId: string | null) {
  sessionStorage.setItem(sessionKey, sessionId)
  if (evidenceId) sessionStorage.setItem(evidenceKey, evidenceId)
  else sessionStorage.removeItem(evidenceKey)
}

export function readRememberedSession() {
  return sessionStorage.getItem(sessionKey)
}

export function readRememberedEvidence() {
  return sessionStorage.getItem(evidenceKey)
}

export function rememberGuidedPath(path: string) {
  sessionStorage.setItem(guidedPathKey, path)
}

export function readRememberedGuidedPath() {
  return sessionStorage.getItem(guidedPathKey)
}

const guidedContextIds = [
  'direct',
  'referred',
  'delegated',
  'mediated',
  'collaborative',
]

export function restoredExperiencePath() {
  const remembered = readRememberedGuidedPath()
  if (!remembered) return '/portfolio/direct'

  try {
    const url = new URL(remembered, 'http://agent-ready.local')
    const parts = url.pathname.split('/').filter(Boolean)
    if (parts[0] !== 'portfolio' || !guidedContextIds.includes(parts[1] ?? '')) {
      return '/portfolio/direct'
    }
    return `${url.pathname}${url.search}`
  } catch {
    return '/portfolio/direct'
  }
}
