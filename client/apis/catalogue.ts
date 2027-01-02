import request from 'superagent'
import type {
  ActivityEvent,
  AvailabilityResult,
  EvidenceRecord,
  Product,
  ResearchSession,
} from '../../models/catalogue.ts'

const rootURL = new URL(`/api/v1`, document.baseURI)

function authorised(token: string | null) {
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function getProducts(): Promise<Product[]> {
  const response = await request.get(`${rootURL}/products`)
  return response.body.products as Product[]
}

export async function getProduct(slug: string): Promise<{
  product: Product
  inventory: { size: string; quantity: number }[]
}> {
  const response = await request.get(`${rootURL}/products/${slug}`)
  return response.body
}

export async function runResearch(input?: {
  query?: string
  size?: string
  budgetNzd?: number
}) {
  const response = await request
    .post(`${rootURL}/demonstration/research`)
    .send(input ?? {})
  return response.body as {
    sessionId: string
    evidence: EvidenceRecord | null
    product?: Product
    availability?: AvailabilityResult
    activity?: ActivityEvent[]
    handoff?: { token: string; expiresAt: string; purpose: string }
    message?: string
  }
}

export async function checkAvailability(productId: string, size: string) {
  const response = await request
    .post(`${rootURL}/research/availability`)
    .send({ productId, size })
  return response.body as { result: AvailabilityResult; summary: string }
}

export async function getEvidence(id: string, handoff: string | null) {
  const response = await request
    .get(`${rootURL}/evidence/${id}`)
    .set('Accept', 'application/json')
    .set(authorised(handoff))
  return response.body as {
    evidence: EvidenceRecord
    product: Product
    currentAvailability: AvailabilityResult | null
    historical: boolean
  }
}

export async function getEvidenceHtml(id: string, handoff: string | null) {
  const response = await request
    .get(`${rootURL}/evidence/${id}`)
    .set('Accept', 'text/html')
    .set(authorised(handoff))
  return response.text
}

export async function getSession(id: string, handoff: string | null) {
  const response = await request
    .get(`${rootURL}/research/sessions/${id}`)
    .set(authorised(handoff))
  return response.body as {
    session: ResearchSession
    product: Product | null
    activity: ActivityEvent[]
  }
}
