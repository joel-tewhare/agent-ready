export type OperatorScope = 'research:run' | 'research:read'

export interface OperatorCredential {
  id: string
  clientId: string
  scopes: OperatorScope[]
  expiresAt: string
}

export interface HandoffRecord {
  id: string
  sessionId: string
  evidenceId: string | null
  purpose: 'inspect-research'
  expiresAt: string
}

export type AccessPrincipal =
  | { kind: 'public' }
  | { kind: 'operator'; credential: OperatorCredential }
  | { kind: 'handoff'; handoff: HandoffRecord }
