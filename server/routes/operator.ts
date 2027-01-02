import { Router } from 'express'

import { DEMO_CLIENT_ID, getDemoClientSecret } from '../auth/demo-client.ts'
import { findDemoClient, issueOperatorCredential } from '../db/authority.ts'
import { sendProblem } from '../http/errors.ts'
import { noStore } from '../http/headers.ts'
import { consumeLimit } from '../http/limit.ts'
import { hashSecret, secretsMatch } from '../auth/tokens.ts'

const router = Router()

router.post('/token', async (req, res) => {
  noStore(res)
  try {
    if (!consumeLimit(`token:${req.ip}`, 20, 60_000)) {
      sendProblem(res, 429, 'Too many requests', 'Credential issuance is temporarily bounded.')
      return
    }

    const clientId = typeof req.body?.clientId === 'string' ? req.body.clientId : ''
    const clientSecret =
      typeof req.body?.clientSecret === 'string' ? req.body.clientSecret : ''
    const client = await findDemoClient(clientId)

    if (
      clientId !== DEMO_CLIENT_ID ||
      !client ||
      !clientSecret ||
      client.secret_hash !== hashSecret(clientSecret) ||
      !secretsMatch(clientSecret, getDemoClientSecret())
    ) {
      sendProblem(
        res,
        401,
        'Credential refused',
        'The demonstration client credential was not accepted.',
      )
      return
    }

    const issued = await issueOperatorCredential(clientId)
    res.json({
      tokenType: 'Bearer',
      accessToken: issued.token,
      expiresAt: issued.expiresAt,
      scopes: issued.scopes,
    })
  } catch (error) {
    console.error(error)
    sendProblem(res, 500, 'Issuer unavailable', 'The operator credential could not be issued.')
  }
})

export default router
