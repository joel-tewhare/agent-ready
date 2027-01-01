import request from 'supertest'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import connection from '../db/connection.ts'
import server from '../server.ts'

beforeAll(async () => {
  await connection.migrate.latest()
  await connection.seed.run()
})

afterAll(async () => {
  await connection.destroy()
})

describe('catalogue and research', () => {
  it('returns the same product facts regardless of a referral-style query', async () => {
    const direct = await request(server).get('/api/v1/products/relaxed-linen-shirt')
    const referred = await request(server).get(
      '/api/v1/products/relaxed-linen-shirt?utm_source=chatgpt.com',
    )

    expect(direct.status).toBe(200)
    expect(referred.status).toBe(200)
    expect(referred.body.product).toEqual(direct.body.product)
    expect(referred.body.inventory).toEqual(direct.body.inventory)
  })

  it('reports unmatched and unknown availability accurately', async () => {
    const unmatched = await request(server)
      .post('/api/v1/research/availability')
      .send({ productId: 'linen-001', size: 'XS' })
    const unknown = await request(server)
      .post('/api/v1/research/availability')
      .send({ productId: 'linen-001', size: 'XXL' })

    expect(unmatched.body.result.outcome).toBe('unmatched')
    expect(unmatched.body.result.available).toBe(false)
    expect(unknown.body.result.outcome).toBe('unknown')
    expect(unknown.body.result.available).toBeNull()
  })

  it('records research without creating a purchase', async () => {
    const response = await request(server).post('/api/v1/research/run').send({
      query: 'relaxed linen',
      size: 'L',
      budgetNzd: 150,
    })

    expect(response.status).toBe(201)
    expect(response.body.product.id).toBe('linen-001')
    expect(response.body.availability.outcome).toBe('matched')
    expect(response.body.evidence.researchComplete).toBe(true)
    expect(
      response.body.activity.some((event: { summary: string }) =>
        event.summary.includes('not a cart change, order, or purchase'),
      ),
    ).toBe(true)

    const tables = await connection.raw(
      "select name from sqlite_master where type = 'table'",
    )
    const names = tables.map((row: { name: string }) => row.name)
    expect(names).not.toContain('orders')
    expect(names).not.toContain('carts')
  })

  it('does not open continuation for a missing session', async () => {
    const response = await request(server).get(
      '/api/v1/research/sessions/missing-session',
    )
    expect(response.status).toBe(404)
  })
})
