import { readFileSync, readdirSync, statSync } from 'node:fs'
import type { AddressInfo } from 'node:net'
import * as Path from 'node:path'
import request from 'supertest'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'

import { ensureDemoClient } from '../auth/demo-client.ts'
import connection from '../db/connection.ts'
import { expireCredential, expireHandoff } from '../db/authority.ts'
import { resetLimits } from '../http/limit.ts'
import { researchFailpoint } from '../research-failpoint.ts'
import server from '../server.ts'

let listening: ReturnType<typeof server.listen> | undefined

const clientId = 'form-and-field-demo-operator'
const clientSecret = 'test-demo-client-secret'

async function issueToken() {
  const response = await request(server)
    .post('/api/v1/operator/token')
    .set('Host', 'localhost')
    .send({ clientId, clientSecret })
  expect(response.status).toBe(200)
  return response.body as {
    accessToken: string
    expiresAt: string
    scopes: string[]
  }
}

async function runResearch(token: string) {
  return request(server)
    .post('/api/v1/research/run')
    .set('Host', 'localhost')
    .set('Authorization', `Bearer ${token}`)
    .send({ query: 'relaxed linen', size: 'L', budgetNzd: 150 })
}

beforeAll(async () => {
  await connection.migrate.latest()
  await connection.seed.run()
  await ensureDemoClient()
  listening = await new Promise((resolve) => {
    const started = server.listen(0, '127.0.0.1', () => resolve(started))
  })
  const address = listening?.address() as AddressInfo
  process.env.AGENT_READY_RETAILER_ORIGIN = `http://127.0.0.1:${address.port}`
})

beforeEach(() => {
  resetLimits()
  researchFailpoint.after = null
})

afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    if (!listening) {
      resolve()
      return
    }
    listening.close((error) => (error ? reject(error) : resolve()))
  })
  await connection.destroy()
})

describe('catalogue and research', () => {
  it('returns the same product facts regardless of a referral-style query', async () => {
    const direct = await request(server)
      .get('/api/v1/products/relaxed-linen-shirt')
      .set('Host', 'localhost')
    const referred = await request(server)
      .get('/api/v1/products/relaxed-linen-shirt?utm_source=chatgpt.com')
      .set('Host', 'localhost')

    expect(direct.status).toBe(200)
    expect(referred.status).toBe(200)
    expect(referred.body.product).toEqual(direct.body.product)
    expect(referred.body.inventory).toEqual(direct.body.inventory)
  })

  it('reports unmatched and unknown availability accurately', async () => {
    const unmatched = await request(server)
      .post('/api/v1/research/availability')
      .set('Host', 'localhost')
      .send({ productId: 'linen-001', size: 'XS' })
    const unknown = await request(server)
      .post('/api/v1/research/availability')
      .set('Host', 'localhost')
      .send({ productId: 'linen-001', size: 'XXL' })

    expect(unmatched.body.result.outcome).toBe('unmatched')
    expect(unmatched.body.result.available).toBe(false)
    expect(unknown.body.result.outcome).toBe('unknown')
    expect(unknown.body.result.available).toBeNull()
  })

  it('records research without creating a purchase', async () => {
    const issued = await issueToken()
    const response = await runResearch(issued.accessToken)

    expect(response.status).toBe(201)
    expect(response.body.product.id).toBe('linen-001')
    expect(response.body.availability.outcome).toBe('matched')
    expect(response.body.evidence.researchComplete).toBe(true)
    expect(response.body.handoff.token).toBeTruthy()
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
})

describe('authority and representation', () => {
  it('refuses research, evidence, and activity without authority', async () => {
    const research = await request(server)
      .post('/api/v1/research/run')
      .set('Host', 'localhost')
      .send({ query: 'relaxed linen', size: 'L', budgetNzd: 150 })
    const activity = await request(server)
      .get('/api/v1/research/activity')
      .set('Host', 'localhost')
    const evidence = await request(server)
      .get('/api/v1/evidence/missing')
      .set('Host', 'localhost')

    expect(research.status).toBe(401)
    expect(activity.status).toBe(400)
    expect(evidence.status).toBe(401)
  })

  it('refuses a session identifier as continuation authority', async () => {
    const issued = await issueToken()
    const created = await runResearch(issued.accessToken)
    const session = await request(server)
      .get(`/api/v1/research/sessions/${created.body.sessionId}`)
      .set('Host', 'localhost')

    expect(session.status).toBe(401)
  })

  it('refuses a valid credential or handoff for an unrelated record', async () => {
    const firstToken = (await issueToken()).accessToken
    const firstRun = await runResearch(firstToken)
    const secondToken = (await issueToken()).accessToken
    const secondRun = await runResearch(secondToken)

    const unrelatedCredential = await request(server)
      .get(`/api/v1/evidence/${secondRun.body.evidence.id}`)
      .set('Host', 'localhost')
      .set('Accept', 'application/json')
      .set('Authorization', `Bearer ${firstToken}`)
    const unrelatedHandoff = await request(server)
      .get(`/api/v1/evidence/${secondRun.body.evidence.id}`)
      .set('Host', 'localhost')
      .set('Accept', 'application/json')
      .set('Authorization', `Bearer ${firstRun.body.handoff.token}`)

    expect(firstRun.status).toBe(201)
    expect(secondRun.status).toBe(201)
    expect(unrelatedCredential.status).toBe(403)
    expect(unrelatedHandoff.status).toBe(403)
  })

  it('negotiates evidence HTML and JSON with the same access rule', async () => {
    const created = await runResearch((await issueToken()).accessToken)
    const json = await request(server)
      .get(`/api/v1/evidence/${created.body.evidence.id}`)
      .set('Host', 'localhost')
      .set('Accept', 'application/json')
      .set('Authorization', `Bearer ${created.body.handoff.token}`)
    const html = await request(server)
      .get(`/api/v1/evidence/${created.body.evidence.id}`)
      .set('Host', 'localhost')
      .set('Accept', 'text/html')
      .set('Authorization', `Bearer ${created.body.handoff.token}`)
    const unsupported = await request(server)
      .get(`/api/v1/evidence/${created.body.evidence.id}`)
      .set('Host', 'localhost')
      .set('Accept', 'application/xml')
      .set('Authorization', `Bearer ${created.body.handoff.token}`)
    const excludedHtml = await request(server)
      .get(`/api/v1/evidence/${created.body.evidence.id}`)
      .set('Host', 'localhost')
      .set('Accept', 'text/html;q=0, application/json')
      .set('Authorization', `Bearer ${created.body.handoff.token}`)
    const jsonRange = await request(server)
      .get(`/api/v1/evidence/${created.body.evidence.id}`)
      .set('Host', 'localhost')
      .set('Accept', 'application/*')
      .set('Authorization', `Bearer ${created.body.handoff.token}`)
    const htmlRange = await request(server)
      .get(`/api/v1/evidence/${created.body.evidence.id}`)
      .set('Host', 'localhost')
      .set('Accept', 'text/*')
      .set('Authorization', `Bearer ${created.body.handoff.token}`)
    const browserAccept = await request(server)
      .get(`/api/v1/evidence/${created.body.evidence.id}`)
      .set('Host', 'localhost')
      .set(
        'Accept',
        'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      )
      .set('Authorization', `Bearer ${created.body.handoff.token}`)
    const unauthorisedHtml = await request(server)
      .get(`/api/v1/evidence/${created.body.evidence.id}`)
      .set('Host', 'localhost')
      .set('Accept', 'text/html')
    const unauthorisedRange = await request(server)
      .get(`/api/v1/evidence/${created.body.evidence.id}`)
      .set('Host', 'localhost')
      .set('Accept', 'application/*')

    expect(json.status).toBe(200)
    expect(json.body.evidence.id).toBe(created.body.evidence.id)
    expect(json.headers.vary).toMatch(/Accept/)
    expect(json.headers['cache-control']).toMatch(/no-store/)
    expect(html.status).toBe(200)
    expect(html.headers['content-type']).toMatch(/text\/html/)
    expect(html.text).toContain('Form & Field research note')
    expect(html.headers.vary).toMatch(/Accept/)
    expect(html.headers['cache-control']).toMatch(/no-store/)
    expect(unsupported.status).toBe(406)
    expect(excludedHtml.status).toBe(200)
    expect(excludedHtml.body.evidence.id).toBe(created.body.evidence.id)
    expect(jsonRange.status).toBe(200)
    expect(jsonRange.body.evidence.id).toBe(created.body.evidence.id)
    expect(htmlRange.status).toBe(200)
    expect(htmlRange.headers['content-type']).toMatch(/text\/html/)
    expect(browserAccept.status).toBe(200)
    expect(browserAccept.headers['content-type']).toMatch(/text\/html/)
    expect(unauthorisedHtml.status).toBe(401)
    expect(unauthorisedRange.status).toBe(401)
  })

  it('rejects invalid demonstration input without creating research records', async () => {
    const beforeSessions = await connection('sessions').count({ count: '*' }).first()
    const beforeEvidence = await connection('evidence').count({ count: '*' }).first()
    const nullQuery = await request(server)
      .post('/api/v1/demonstration/research')
      .set('Host', 'localhost')
      .send({ query: null, size: 'L', budgetNzd: 150 })
    const arrayBody = await request(server)
      .post('/api/v1/demonstration/research')
      .set('Host', 'localhost')
      .send([])
    const invalidSize = await request(server)
      .post('/api/v1/demonstration/research')
      .set('Host', 'localhost')
      .send({ query: 'relaxed linen', size: 'nope', budgetNzd: 150 })
    const afterSessions = await connection('sessions').count({ count: '*' }).first()
    const afterEvidence = await connection('evidence').count({ count: '*' }).first()

    expect(nullQuery.status).toBe(400)
    expect(arrayBody.status).toBe(400)
    expect(invalidSize.status).toBe(400)
    expect(Number(afterSessions?.count)).toBe(Number(beforeSessions?.count))
    expect(Number(afterEvidence?.count)).toBe(Number(beforeEvidence?.count))
  })

  it('refuses a non-empty demonstration request with an unsupported content type', async () => {
    const beforeSessions = await connection('sessions').count({ count: '*' }).first()
    const beforeEvidence = await connection('evidence').count({ count: '*' }).first()
    const response = await request(server)
      .post('/api/v1/demonstration/research')
      .set('Host', 'localhost')
      .set('Content-Type', 'application/x-www-form-urlencoded')
      .send('size=nope&budgetNzd=-1')
    const afterSessions = await connection('sessions').count({ count: '*' }).first()
    const afterEvidence = await connection('evidence').count({ count: '*' }).first()

    expect(response.status).toBe(400)
    expect(Number(afterSessions?.count)).toBe(Number(beforeSessions?.count))
    expect(Number(afterEvidence?.count)).toBe(Number(beforeEvidence?.count))
  })

  it('runs the labelled default demonstration when fields are omitted', async () => {
    const demo = await request(server)
      .post('/api/v1/demonstration/research')
      .set('Host', 'localhost')
      .send({})

    expect(demo.status).toBe(201)
    expect(demo.body.product.id).toBe('linen-001')
    expect(demo.body.handoff.token).toBeTruthy()
  })

  it('rejects invalid research input without creating a session', async () => {
    const before = await connection('sessions').count({ count: '*' }).first()
    const issued = await issueToken()
    const response = await request(server)
      .post('/api/v1/research/run')
      .set('Host', 'localhost')
      .set('Authorization', `Bearer ${issued.accessToken}`)
      .send({ query: { nested: true }, size: 'L', budgetNzd: 'nope' })
    const after = await connection('sessions').count({ count: '*' }).first()

    expect(response.status).toBe(400)
    expect(Number(after?.count)).toBe(Number(before?.count))
  })

  it('rolls back research persistence after a mid-write failure', async () => {
    const beforeSessions = await connection('sessions').count({ count: '*' }).first()
    const beforeEvidence = await connection('evidence').count({ count: '*' }).first()
    const beforeActivity = await connection('activity').count({ count: '*' }).first()
    researchFailpoint.after = 'evidence'
    const issued = await issueToken()
    const response = await runResearch(issued.accessToken)
    const afterSessions = await connection('sessions').count({ count: '*' }).first()
    const afterEvidence = await connection('evidence').count({ count: '*' }).first()
    const afterActivity = await connection('activity').count({ count: '*' }).first()

    expect(response.status).toBe(500)
    expect(Number(afterSessions?.count)).toBe(Number(beforeSessions?.count))
    expect(Number(afterEvidence?.count)).toBe(Number(beforeEvidence?.count))
    expect(Number(afterActivity?.count)).toBe(Number(beforeActivity?.count))
  })

  it('refuses expired credentials and handoffs', async () => {
    const issued = await issueToken()
    const created = await runResearch(issued.accessToken)
    const credential = await connection('operator_credentials')
      .where({ token_hash: (await import('../auth/tokens.ts')).hashSecret(issued.accessToken) })
      .first()
    const handoff = await connection('handoffs')
      .where({
        token_hash: (await import('../auth/tokens.ts')).hashSecret(
          created.body.handoff.token,
        ),
      })
      .first()

    await expireCredential(String(credential.id))
    await expireHandoff(String(handoff.id))

    const expiredRun = await runResearch(issued.accessToken)
    const expiredEvidence = await request(server)
      .get(`/api/v1/evidence/${created.body.evidence.id}`)
      .set('Host', 'localhost')
      .set('Authorization', `Bearer ${created.body.handoff.token}`)

    expect(expiredRun.status).toBe(401)
    expect(expiredEvidence.status).toBe(401)
  })

  it('bounds automated research', async () => {
    const issued = await issueToken()
    const statuses = []
    for (let index = 0; index < 9; index += 1) {
      const response = await runResearch(issued.accessToken)
      statuses.push(response.status)
    }
    expect(statuses.filter((status) => status === 201)).toHaveLength(8)
    expect(statuses[statuses.length - 1]).toBe(429)
  })

  it('refuses non-local hosts and does not leak internals', async () => {
    const remote = await request(server)
      .get('/api/v1/products')
      .set('Host', 'evil.example')
    const malformed = await request(server)
      .post('/api/v1/research/run')
      .set('Host', 'localhost')
      .set('Content-Type', 'application/json')
      .send('{bad')

    expect(remote.status).toBe(403)
    expect(malformed.status).toBe(400)
    expect(JSON.stringify(malformed.body)).not.toMatch(/\/Users\//)
    expect(malformed.headers['referrer-policy']).toBe('no-referrer')
  })

  it('publishes the capability contract used by the demonstration runner', async () => {
    const contract = await request(server).get('/openapi.json').set('Host', 'localhost')
    const demo = await request(server)
      .post('/api/v1/demonstration/research')
      .set('Host', 'localhost')
      .send({ query: 'relaxed linen', size: 'L', budgetNzd: 150 })

    expect(contract.status).toBe(200)
    expect(contract.body.paths['/api/v1/operator/token'].post.requestBody.content['application/json'].schema.required).toEqual([
      'clientId',
      'clientSecret',
    ])
    expect(contract.body.paths['/api/v1/research/run'].post.requestBody.content['application/json'].schema.required).toEqual([
      'query',
      'size',
      'budgetNzd',
    ])
    expect(contract.body.paths['/api/v1/research/run'].post.security).toEqual([
      { operatorCredential: ['research:run'] },
    ])
    expect(contract.body.paths['/api/v1/research/run'].post.responses['201']).toBeTruthy()
    expect(contract.body.paths['/api/v1/research/run'].post.responses['401']).toBeTruthy()
    expect(demo.status).toBe(201)
    expect(demo.body.handoff.token).toBeTruthy()
  })

  it('has the demonstration runner issue and then present an operator credential', async () => {
    const originalFetch = globalThis.fetch
    const calls: { path: string; method: string; authorised: boolean }[] = []
    globalThis.fetch = async (input, init) => {
      const url = new URL(String(input))
      const headers = new Headers(init?.headers)
      calls.push({
        path: url.pathname,
        method: (init?.method ?? 'GET').toUpperCase(),
        authorised: Boolean(headers.get('authorization')),
      })
      return originalFetch(input, init)
    }

    try {
      const demo = await request(server)
        .post('/api/v1/demonstration/research')
        .set('Host', 'localhost')
        .send({ query: 'relaxed linen', size: 'L', budgetNzd: 150 })

      expect(demo.status).toBe(201)
      expect(calls).toEqual([
        { path: '/openapi.json', method: 'GET', authorised: false },
        { path: '/api/v1/operator/token', method: 'POST', authorised: false },
        { path: '/api/v1/research/run', method: 'POST', authorised: true },
      ])
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('does not let the demonstration runner bypass a broken published research path', async () => {
    const originalFetch = globalThis.fetch
    const before = await connection('sessions').count({ count: '*' }).first()
    globalThis.fetch = async (input, init) => {
      const url = new URL(String(input))
      const response = await originalFetch(input, init)
      if (url.pathname !== '/openapi.json') return response
      const document = await response.json()
      document.paths['/api/v1/research/missing'] = document.paths['/api/v1/research/run']
      delete document.paths['/api/v1/research/run']
      return new Response(JSON.stringify(document), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    try {
      const demo = await request(server)
        .post('/api/v1/demonstration/research')
        .set('Host', 'localhost')
        .send({ query: 'relaxed linen', size: 'L', budgetNzd: 150 })
      const after = await connection('sessions').count({ count: '*' }).first()

      expect(demo.status).toBe(500)
      expect(Number(after?.count)).toBe(Number(before?.count))
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('does not let the demonstration runner bypass a refused protected research operation', async () => {
    const originalFetch = globalThis.fetch
    const before = await connection('sessions').count({ count: '*' }).first()
    globalThis.fetch = async (input, init) => {
      const url = new URL(String(input))
      if (url.pathname === '/api/v1/research/run') {
        return new Response(
          JSON.stringify({
            type: 'about:blank',
            title: 'Authority required',
            status: 401,
            detail: 'Delegated research requires an operator credential.',
          }),
          { status: 401, headers: { 'Content-Type': 'application/json' } },
        )
      }
      return originalFetch(input, init)
    }

    try {
      const demo = await request(server)
        .post('/api/v1/demonstration/research')
        .set('Host', 'localhost')
        .send({ query: 'relaxed linen', size: 'L', budgetNzd: 150 })
      const after = await connection('sessions').count({ count: '*' }).first()

      expect(demo.status).toBe(500)
      expect(Number(after?.count)).toBe(Number(before?.count))
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('does not expose the demonstration client secret through public surfaces', async () => {
    const contract = await request(server).get('/openapi.json').set('Host', 'localhost')
    const products = await request(server).get('/api/v1/products').set('Host', 'localhost')
    const clientRoot = Path.resolve('client')
    const files: string[] = []
    const walk = (directory: string) => {
      for (const entry of readdirSync(directory)) {
        const full = Path.join(directory, entry)
        if (statSync(full).isDirectory()) walk(full)
        else files.push(full)
      }
    }
    walk(clientRoot)

    expect(JSON.stringify(contract.body)).not.toContain(clientSecret)
    expect(JSON.stringify(products.body)).not.toContain(clientSecret)
    for (const file of files) {
      expect(readFileSync(file, 'utf8')).not.toContain(clientSecret)
    }
  })

  it('refuses client-authored session activity', async () => {
    const response = await request(server)
      .post('/api/v1/research/availability')
      .set('Host', 'localhost')
      .send({ productId: 'linen-001', size: 'M', sessionId: 'anything' })
    expect(response.status).toBe(400)
  })
})
