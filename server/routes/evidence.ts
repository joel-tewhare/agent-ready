import { Router } from 'express'

import { canReadEvidence, resolvePrincipal } from '../auth/access.ts'
import * as db from '../db/catalogue.ts'
import { renderEvidenceHtml } from '../evidence-html.ts'
import { sendProblem } from '../http/errors.ts'
import { noStore } from '../http/headers.ts'

const router = Router()

function negotiate(acceptHeader: string | undefined) {
  const accept = (acceptHeader ?? '*/*').toLowerCase()
  if (accept.includes('text/html')) return 'html'
  if (accept.includes('application/json') || accept.includes('*/*')) return 'json'
  return null
}

router.get('/:id', async (req, res) => {
  noStore(res)
  res.setHeader('Vary', 'Accept, Authorization')
  try {
    const principal = await resolvePrincipal(req)
    if (principal.kind === 'public') {
      sendProblem(res, 401, 'Authority required', 'Evidence is not publicly readable.')
      return
    }

    const representation = negotiate(req.headers.accept)
    if (!representation) {
      sendProblem(
        res,
        406,
        'Unsupported representation',
        'Evidence is available as application/json or text/html.',
      )
      return
    }

    const access = await canReadEvidence(principal, req.params.id)
    if (!access.evidence) {
      sendProblem(res, 404, 'Unknown evidence', 'No evidence record was found.')
      return
    }
    if (!access.allowed) {
      sendProblem(res, 403, 'Insufficient permission', 'This authority cannot read that evidence.')
      return
    }

    const product = await db.getProductById(access.evidence.productId)
    if (!product) {
      sendProblem(res, 404, 'Unknown product', 'The evidence product is no longer in the catalogue.')
      return
    }
    const current = await db.checkAvailability(product.id, access.evidence.requestedSize)
    const payload = {
      evidence: access.evidence,
      product,
      currentAvailability: current,
      historical: true,
    }

    if (representation === 'html') {
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      res.send(renderEvidenceHtml(payload))
      return
    }

    res.json(payload)
  } catch (error) {
    console.error(error)
    sendProblem(res, 500, 'Evidence unavailable', 'The evidence could not be loaded.')
  }
})

export default router
