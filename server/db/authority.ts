import db from './connection.ts'
import { expiryFromNow, generateToken, hashSecret, isExpired } from '../auth/tokens.ts'
import type { HandoffRecord, OperatorCredential, OperatorScope } from '../../models/authority.ts'

const OPERATOR_TTL_MINUTES = 15
const HANDOFF_TTL_MINUTES = 30
const OPERATOR_SCOPES: OperatorScope[] = ['research:run', 'research:read']

export async function findDemoClient(id: string) {
  return db('demonstration_clients').where({ id }).first()
}

export async function issueOperatorCredential(clientId: string) {
  const token = generateToken()
  const createdAt = new Date().toISOString()
  const expiresAt = expiryFromNow(OPERATOR_TTL_MINUTES)
  const id = generateToken()
  await db('operator_credentials').insert({
    id,
    token_hash: hashSecret(token),
    client_id: clientId,
    scopes: OPERATOR_SCOPES.join(' '),
    expires_at: expiresAt,
    created_at: createdAt,
  })
  return {
    id,
    token,
    scopes: OPERATOR_SCOPES,
    expiresAt,
  }
}

export async function findOperatorCredentialByToken(token: string) {
  const row = await db('operator_credentials')
    .where({ token_hash: hashSecret(token) })
    .first()
  if (!row) return null
  const credential: OperatorCredential = {
    id: String(row.id),
    clientId: String(row.client_id),
    scopes: String(row.scopes).split(' ') as OperatorScope[],
    expiresAt: String(row.expires_at),
  }
  return credential
}

export async function issueHandoff(
  input: {
    sessionId: string
    evidenceId: string | null
  },
  trx: typeof db = db,
) {
  const token = generateToken()
  const createdAt = new Date().toISOString()
  const expiresAt = expiryFromNow(HANDOFF_TTL_MINUTES)
  const id = generateToken()
  await trx('handoffs').insert({
    id,
    token_hash: hashSecret(token),
    session_id: input.sessionId,
    evidence_id: input.evidenceId,
    purpose: 'inspect-research',
    expires_at: expiresAt,
    created_at: createdAt,
  })
  return { id, token, expiresAt, purpose: 'inspect-research' as const }
}

export async function findHandoffByToken(token: string) {
  const row = await db('handoffs').where({ token_hash: hashSecret(token) }).first()
  if (!row) return null
  const handoff: HandoffRecord = {
    id: String(row.id),
    sessionId: String(row.session_id),
    evidenceId: row.evidence_id ? String(row.evidence_id) : null,
    purpose: 'inspect-research',
    expiresAt: String(row.expires_at),
  }
  return handoff
}

export async function expireCredential(id: string) {
  await db('operator_credentials')
    .where({ id })
    .update({ expires_at: new Date(Date.now() - 1000).toISOString() })
}

export async function expireHandoff(id: string) {
  await db('handoffs')
    .where({ id })
    .update({ expires_at: new Date(Date.now() - 1000).toISOString() })
}

export function credentialIsUsable(credential: OperatorCredential | null) {
  return Boolean(credential && !isExpired(credential.expiresAt))
}

export function handoffIsUsable(handoff: HandoffRecord | null) {
  return Boolean(handoff && !isExpired(handoff.expiresAt))
}
