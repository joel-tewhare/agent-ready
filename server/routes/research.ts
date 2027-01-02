import { Router } from 'express'

import {
  canReadEvidence,
  canReadSession,
  operatorHasScope,
  resolvePrincipal,
} from '../auth/access.ts'
import * as db from '../db/catalogue.ts'
import { renderEvidenceHtml } from '../evidence-html.ts'
import { sendProblem } from '../http/errors.ts'
import { noStore } from '../http/headers.ts'
import { consumeLimit } from '../http/limit.ts'
import { readBudget, readProductId, readSize, readBoundedString } from '../http/validate.ts'
import { persistResearch } from '../research-run.ts'

const router = Router()

router.post('/availability', async (req, res) => {
  try {
    if (req.body?.sessionId) {
      sendProblem(
        res,
        400,
        'Invalid availability check',
        'A shopper size check cannot attach activity to a research session.',
      )
      return
    }

    const productId = readProductId(req.body?.productId)
    const size = readBoundedString(req.body?.size, 8)
    if (!productId || !size) {
      sendProblem(res, 400, 'Invalid availability check', 'A product and size are required.')
      return
    }

    const result = await db.checkAvailability(productId, size)
    const product = await db.getProductById(productId)
    const summary =
      result.outcome === 'unknown'
        ? `Size ${size} availability could not be checked.`
        : result.available
          ? `Size ${size} checked for ${product?.name ?? productId}: available.`
          : `Size ${size} checked for ${product?.name ?? productId}: not available.`

    res.json({ result, summary })
  } catch (error) {
    console.error(error)
    sendProblem(res, 500, 'Availability unavailable', 'Availability could not be checked.')
  }
})

router.post('/run', async (req, res) => {
  noStore(res)
  try {
    const principal = await resolvePrincipal(req)
    if (principal.kind !== 'operator') {
      sendProblem(res, 401, 'Authority required', 'Delegated research requires an operator credential.')
      return
    }
    if (!operatorHasScope(principal, 'research:run')) {
      sendProblem(res, 403, 'Insufficient permission', 'This credential cannot run research.')
      return
    }
    if (!consumeLimit(`research:${principal.credential.id}`, 8, 60_000)) {
      sendProblem(res, 429, 'Too many requests', 'Automated research is temporarily bounded.')
      return
    }

    const query = readBoundedString(req.body?.query, 80)
    const size = readSize(req.body?.size)
    const budgetNzd = readBudget(req.body?.budgetNzd)
    if (!query || !size || budgetNzd == null) {
      sendProblem(
        res,
        400,
        'Invalid research request',
        'Research requires a query, a known size, and a whole-dollar budget.',
      )
      return
    }

    const result = await persistResearch({
      credentialId: principal.credential.id,
      query,
      size,
      budgetNzd,
    })

    if (!result.product) {
      res.json({
        sessionId: result.sessionId,
        evidenceId: null,
        products: result.matches,
        handoff: {
          token: result.handoff.token,
          expiresAt: result.handoff.expiresAt,
          purpose: result.handoff.purpose,
        },
        message: 'No product matched the research request.',
      })
      return
    }

    res.status(201).json({
      sessionId: result.sessionId,
      evidence: result.evidence,
      product: result.product,
      availability: result.availability,
      activity: result.activity,
      handoff: {
        token: result.handoff.token,
        expiresAt: result.handoff.expiresAt,
        purpose: result.handoff.purpose,
      },
    })
  } catch (error) {
    console.error(error)
    sendProblem(res, 500, 'Research unavailable', 'The research demonstration could not be completed.')
  }
})

router.get('/activity', async (req, res) => {
  noStore(res)
  try {
    const sessionId = readBoundedString(req.query.sessionId, 80)
    if (!sessionId) {
      sendProblem(res, 400, 'Session required', 'Activity can be read only for one research session.')
      return
    }
    const principal = await resolvePrincipal(req)
    if (principal.kind === 'public') {
      sendProblem(res, 401, 'Authority required', 'Activity is not publicly readable.')
      return
    }
    const access = await canReadSession(principal, sessionId)
    if (!access.session) {
      sendProblem(res, 404, 'Unknown session', 'No research session was found.')
      return
    }
    if (!access.allowed) {
      sendProblem(res, 403, 'Insufficient permission', 'This authority cannot read that session.')
      return
    }
    res.json({ activity: await db.listActivity(sessionId) })
  } catch (error) {
    console.error(error)
    sendProblem(res, 500, 'Activity unavailable', 'Activity could not be loaded.')
  }
})

router.get('/sessions/:id', async (req, res) => {
  noStore(res)
  try {
    const principal = await resolvePrincipal(req)
    if (principal.kind === 'public') {
      sendProblem(res, 401, 'Authority required', 'A research session is not publicly readable.')
      return
    }
    const access = await canReadSession(principal, req.params.id)
    if (!access.session) {
      sendProblem(res, 404, 'Unknown session', 'No research session was found.')
      return
    }
    if (!access.allowed) {
      sendProblem(res, 403, 'Insufficient permission', 'This authority cannot read that session.')
      return
    }
    const product = access.session.productId
      ? await db.getProductById(access.session.productId)
      : null
    res.json({
      session: access.session,
      product,
      activity: await db.listActivity(access.session.id),
    })
  } catch (error) {
    console.error(error)
    sendProblem(res, 500, 'Session unavailable', 'The session could not be loaded.')
  }
})

export default router
