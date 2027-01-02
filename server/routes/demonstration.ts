import { Router } from 'express'

import { sendProblem } from '../http/errors.ts'
import { noStore } from '../http/headers.ts'
import { consumeLimit } from '../http/limit.ts'
import { readBudget, readBoundedString, readSize } from '../http/validate.ts'
import { runDelegatedResearch } from '../operator/run.ts'

const router = Router()

router.post('/research', async (req, res) => {
  noStore(res)
  try {
    if (!consumeLimit(`demo:${req.ip}`, 8, 60_000)) {
      sendProblem(res, 429, 'Too many requests', 'The research demonstration is temporarily bounded.')
      return
    }

    const query = readBoundedString(req.body?.query ?? 'relaxed linen', 80)
    const size = readSize(req.body?.size ?? 'L')
    const budgetNzd = readBudget(req.body?.budgetNzd ?? 150)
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
