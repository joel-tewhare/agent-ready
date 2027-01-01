const sessionKey = 'agent-ready.sessionId'
const evidenceKey = 'agent-ready.evidenceId'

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
