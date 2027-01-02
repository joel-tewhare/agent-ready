import { randomBytes } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import * as Path from 'node:path'
import * as URL from 'node:url'

import db from '../db/connection.ts'
import { hashSecret } from './tokens.ts'

const __dirname = Path.dirname(URL.fileURLToPath(import.meta.url))
const secretPath = Path.join(__dirname, '../db/demo-client.secret')

export const DEMO_CLIENT_ID = 'form-and-field-demo-operator'

function readOrCreateSecret() {
  if (process.env.AGENT_READY_DEMO_CLIENT_SECRET) {
    return process.env.AGENT_READY_DEMO_CLIENT_SECRET
  }

  try {
    return readFileSync(secretPath, 'utf8').trim()
  } catch {
    const secret = randomBytes(32).toString('base64url')
    writeFileSync(secretPath, secret, { mode: 0o600 })
    return secret
  }
}

export function getDemoClientSecret() {
  return readOrCreateSecret()
}

export async function ensureDemoClient() {
  const secret = getDemoClientSecret()
  const existing = await db('demonstration_clients').where({ id: DEMO_CLIENT_ID }).first()
  const secretHash = hashSecret(secret)
  const createdAt = new Date().toISOString()

  if (!existing) {
    await db('demonstration_clients').insert({
      id: DEMO_CLIENT_ID,
      secret_hash: secretHash,
      created_at: createdAt,
    })
    return
  }

  if (existing.secret_hash !== secretHash) {
    await db('demonstration_clients').where({ id: DEMO_CLIENT_ID }).update({
      secret_hash: secretHash,
    })
  }
}
