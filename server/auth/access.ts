import type { Request } from 'express'

import {
  credentialIsUsable,
  findHandoffByToken,
  findOperatorCredentialByToken,
  handoffIsUsable,
} from '../db/authority.ts'
import * as catalogue from '../db/catalogue.ts'
import type { AccessPrincipal, OperatorScope } from '../../models/authority.ts'

export function readBearer(req: Request) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) return null
  const token = header.slice('Bearer '.length).trim()
  return token || null
}

export async function resolvePrincipal(req: Request): Promise<AccessPrincipal> {
  const token = readBearer(req)
  if (!token) return { kind: 'public' }

  const credential = await findOperatorCredentialByToken(token)
  if (credential) {
    if (!credentialIsUsable(credential)) return { kind: 'public' }
    return { kind: 'operator', credential }
  }

  const handoff = await findHandoffByToken(token)
  if (handoff && handoffIsUsable(handoff)) {
    return { kind: 'handoff', handoff }
  }

  return { kind: 'public' }
}

export function operatorHasScope(
  principal: AccessPrincipal,
  scope: OperatorScope,
) {
  return principal.kind === 'operator' && principal.credential.scopes.includes(scope)
}

export async function canReadSession(
  principal: AccessPrincipal,
  sessionId: string,
) {
  const session = await catalogue.getSession(sessionId)
  if (!session) return { allowed: false as const, session: null }

  if (
    principal.kind === 'operator' &&
    principal.credential.scopes.includes('research:read') &&
    session.credentialId === principal.credential.id
  ) {
    return { allowed: true as const, session }
  }

  if (principal.kind === 'handoff' && principal.handoff.sessionId === sessionId) {
    return { allowed: true as const, session }
  }

  return { allowed: false as const, session }
}

export async function canReadEvidence(
  principal: AccessPrincipal,
  evidenceId: string,
) {
  const evidence = await catalogue.getEvidence(evidenceId)
  if (!evidence) return { allowed: false as const, evidence: null, session: null }
  const session = await catalogue.getSession(evidence.sessionId)

  if (
    principal.kind === 'operator' &&
    principal.credential.scopes.includes('research:read') &&
    session?.credentialId === principal.credential.id
  ) {
    return { allowed: true as const, evidence, session }
  }

  if (
    principal.kind === 'handoff' &&
    principal.handoff.evidenceId === evidenceId &&
    principal.handoff.sessionId === evidence.sessionId
  ) {
    return { allowed: true as const, evidence, session }
  }

  return { allowed: false as const, evidence, session }
}
