import { randomUUID } from 'node:crypto'

import db from './db/connection.ts'
import * as catalogue from './db/catalogue.ts'
import { issueHandoff } from './db/authority.ts'
import { researchFailpoint } from './research-failpoint.ts'

function maybeFail(stage: 'session' | 'activity' | 'evidence') {
  if (researchFailpoint.after === stage) {
    throw new Error(`Research persistence failed after ${stage}.`)
  }
}

export async function persistResearch(input: {
  credentialId: string
  query: string
  size: string
  budgetNzd: number
}) {
  const sessionId = randomUUID()
  const evidenceId = randomUUID()
  const matches = await catalogue.searchProducts(input.query)

  const persisted = await db.transaction(async (trx) => {
    await catalogue.createSession(
      {
        id: sessionId,
        productId: matches[0]?.id ?? null,
        requestedSize: input.size,
        budgetNzd: input.budgetNzd,
        credentialId: input.credentialId,
      },
      trx,
    )
    maybeFail('session')

    await catalogue.addActivity(
      {
        sessionId,
        kind: 'search',
        summary: `Catalogue searched for “${input.query}”. ${matches.length} ${
          matches.length === 1 ? 'product' : 'products'
        } returned.`,
        outcome: matches.length ? 'recorded' : 'unmatched',
      },
      trx,
    )
    maybeFail('activity')

    const product = matches[0] ?? null
    if (!product) {
      const handoff = await issueHandoff(
        { sessionId, evidenceId: null },
        trx,
      )
      return {
        sessionId,
        evidence: null,
        product: null,
        availability: null,
        matches,
        handoff,
      }
    }

    await catalogue.addActivity(
      {
        sessionId,
        kind: 'detail',
        summary: `${product.name} retrieved. Material ${product.material}, fit ${product.fit}, price NZ$${product.priceNzd}.`,
        outcome: 'recorded',
      },
      trx,
    )

    const availability = await catalogue.checkAvailability(
      product.id,
      input.size,
      trx,
    )
    await catalogue.addActivity(
      {
        sessionId,
        kind: 'availability',
        summary:
          availability.outcome === 'unknown'
            ? `Size ${input.size} availability could not be checked.`
            : availability.available
              ? `Size ${input.size} checked: available.`
              : `Size ${input.size} checked: not available.`,
        outcome: availability.outcome,
      },
      trx,
    )

    const deliveryNzd = catalogue.DELIVERY_NZD
    const totalNzd = product.priceNzd + deliveryNzd
    const budgetOutcome = totalNzd <= input.budgetNzd ? 'matched' : 'unmatched'
    await catalogue.addActivity(
      {
        sessionId,
        kind: 'delivery',
        summary: `Delivery calculated at NZ$${deliveryNzd}. Total NZ$${totalNzd} against a NZ$${input.budgetNzd} budget.`,
        outcome: budgetOutcome,
      },
      trx,
    )

    const evidence = await catalogue.saveEvidence(
      {
        id: evidenceId,
        sessionId,
        productId: product.id,
        requestedSize: input.size,
        budgetNzd: input.budgetNzd,
        deliveryNzd,
        totalNzd,
        sizeOutcome: availability.outcome,
        budgetOutcome,
        checkedAt: availability.checkedAt,
        researchComplete: availability.outcome !== 'unknown',
      },
      trx,
    )
    maybeFail('evidence')

    await catalogue.addActivity(
      {
        sessionId,
        kind: 'evidence',
        summary:
          'Research evidence prepared. This is not a cart change, order, or purchase.',
        outcome: 'recorded',
      },
      trx,
    )

    const handoff = await issueHandoff(
      {
        sessionId,
        evidenceId: evidence.id,
      },
      trx,
    )

    return { sessionId, evidence, product, availability, matches, handoff }
  })

  return {
    ...persisted,
    activity: await catalogue.listActivity(persisted.sessionId),
  }
}
