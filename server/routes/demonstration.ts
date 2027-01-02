import { Router, type Request } from 'express'

import { sendProblem } from '../http/errors.ts'
import { noStore } from '../http/headers.ts'
import { consumeLimit } from '../http/limit.ts'
import { readBudget, readBoundedString, readSize } from '../http/validate.ts'
import { runDelegatedResearch } from '../operator/run.ts'

const router = Router()

function hasRequestBody(req: Request) {
  const length = Number(req.headers['content-length'] ?? 0)
  return length > 0 || Boolean(req.headers['transfer-encoding'])
}

router.post('/research', async (req, res) => {
  noStore(res)
  try {
    if (!consumeLimit(`demo:${req.ip}`, 8, 60_000)) {
      sendProblem(res, 429, 'Too many requests', 'The research demonstration is temporarily bounded.')
      return
    }

    if (hasRequestBody(req) && !req.is('application/json')) {
      sendProblem(
        res,
        400,
        'Invalid research request',
        'Research requires a query, a known size, and a whole-dollar budget.',
      )
      return
    }

    if (
      req.body !== undefined &&
      (req.body === null || typeof req.body !== 'object' || Array.isArray(req.body))
    ) {
      sendProblem(
        res,
        400,
        'Invalid research request',
        'Research requires a query, a known size, and a whole-dollar budget.',
      )
      return
    }

    const body = req.body ?? {}
    const query = readBoundedString(
      Object.prototype.hasOwnProperty.call(body, 'query') ? body.query : 'relaxed linen',
      80,
    )
    const size = readSize(Object.prototype.hasOwnProperty.call(body, 'size') ? body.size : 'L')
    const budgetNzd = readBudget(
      Object.prototype.hasOwnProperty.call(body, 'budgetNzd') ? body.budgetNzd : 150,
    )
    if (!query || !size || budgetNzd == null) {
      sendProblem(
        res,
        400,
        'Invalid research request',
        'Research requires a query, a known size, and a whole-dollar budget.',
      )
      return
    }

    const result = await runDelegatedResearch({ query, size, budgetNzd })
    res.status(result.status === 201 ? 201 : result.status).json(result.body)
  } catch (error) {
    console.error(error)
    sendProblem(res, 500, 'Demonstration unavailable', 'The research demonstration could not be completed.')
  }
})

export default router
