import { randomUUID } from 'node:crypto'
import { Router } from 'express'

import * as db from '../db/catalogue.ts'

const router = Router()

router.post('/availability', async (req, res) => {
  try {
    const productId = String(req.body.productId ?? '')
    const size = String(req.body.size ?? '')
    const sessionId = req.body.sessionId ? String(req.body.sessionId) : null
    const result = await db.checkAvailability(productId, size)
    const product = await db.getProductById(productId)
    const summary =
      result.outcome === 'unknown'
        ? `Size ${size} availability could not be checked.`
        : result.available
          ? `Size ${size} checked for ${product?.name ?? productId}: available.`
          : `Size ${size} checked for ${product?.name ?? productId}: not available.`

    await db.addActivity({
      sessionId,
      kind: 'availability',
      summary,
      outcome: result.outcome,
    })

    res.json({ result, summary })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Availability could not be checked.' })
  }
})

router.post('/run', async (req, res) => {
  try {
    const query = String(req.body.query ?? 'relaxed linen')
    const size = String(req.body.size ?? 'L')
    const budgetNzd = Number(req.body.budgetNzd ?? 150)
    const sessionId = randomUUID()
    const evidenceId = randomUUID()

    const matches = await db.searchProducts(query)
    await db.createSession({
      id: sessionId,
      productId: matches[0]?.id ?? null,
      requestedSize: size,
      budgetNzd,
    })
    await db.addActivity({
      sessionId,
      kind: 'search',
      summary: `Catalogue searched for “${query}”. ${matches.length} ${
        matches.length === 1 ? 'product' : 'products'
      } returned.`,
      outcome: matches.length ? 'recorded' : 'unmatched',
    })

    const product = matches[0] ?? null
    if (!product) {
      res.json({
        sessionId,
        evidenceId: null,
        products: matches,
        message: 'No product matched the research request.',
      })
      return
    }

    await db.addActivity({
      sessionId,
      kind: 'detail',
      summary: `${product.name} retrieved. Material ${product.material}, fit ${product.fit}, price NZ$${product.priceNzd}.`,
      outcome: 'recorded',
    })

    const availability = await db.checkAvailability(product.id, size)
    await db.addActivity({
      sessionId,
      kind: 'availability',
      summary:
        availability.outcome === 'unknown'
          ? `Size ${size} availability could not be checked.`
          : availability.available
            ? `Size ${size} checked: available.`
            : `Size ${size} checked: not available.`,
      outcome: availability.outcome,
    })

    const deliveryNzd = db.DELIVERY_NZD
    const totalNzd = product.priceNzd + deliveryNzd
    const budgetOutcome = totalNzd <= budgetNzd ? 'matched' : 'unmatched'
    await db.addActivity({
      sessionId,
      kind: 'delivery',
      summary: `Delivery calculated at NZ$${deliveryNzd}. Total NZ$${totalNzd} against a NZ$${budgetNzd} budget.`,
      outcome: budgetOutcome,
    })

    const evidence = await db.saveEvidence({
      id: evidenceId,
      sessionId,
      productId: product.id,
      requestedSize: size,
      budgetNzd,
      deliveryNzd,
      totalNzd,
      sizeOutcome: availability.outcome,
      budgetOutcome,
      checkedAt: availability.checkedAt,
      researchComplete: availability.outcome !== 'unknown',
    })

    await db.addActivity({
      sessionId,
      kind: 'evidence',
      summary:
        'Research evidence prepared. This is not a cart change, order, or purchase.',
      outcome: 'recorded',
    })

    res.status(201).json({
      sessionId,
      evidence,
      product,
      availability,
      activity: await db.listActivity(sessionId),
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'The research demonstration could not be completed.' })
  }
})

router.get('/activity', async (req, res) => {
  try {
    const sessionId = req.query.sessionId ? String(req.query.sessionId) : undefined
    res.json({ activity: await db.listActivity(sessionId) })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Activity could not be loaded.' })
  }
})

router.get('/sessions/:id', async (req, res) => {
  try {
    const session = await db.getSession(req.params.id)
    if (!session) {
      res.status(404).json({ message: 'No research session was found.' })
      return
    }
    const product = session.productId ? await db.getProductById(session.productId) : null
    const evidenceRows = await db.listActivity(session.id)
    res.json({ session, product, activity: evidenceRows })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'The session could not be loaded.' })
  }
})

router.get('/evidence/:id', async (req, res) => {
  try {
    const evidence = await db.getEvidence(req.params.id)
    if (!evidence) {
      res.status(404).json({ message: 'No evidence record was found.' })
      return
    }
    const product = await db.getProductById(evidence.productId)
    const current = product
      ? await db.checkAvailability(product.id, evidence.requestedSize)
      : null
    res.json({
      evidence,
      product,
      currentAvailability: current,
      historical: true,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'The evidence could not be loaded.' })
  }
})

export default router
