import db from './connection.ts'
import type {
  ActivityEvent,
  AvailabilityResult,
  EvidenceRecord,
  Product,
  ResearchSession,
} from '../../models/catalogue.ts'

function mapProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    colour: String(row.colour),
    priceNzd: Number(row.price_nzd),
    material: String(row.material),
    fit: String(row.fit),
    description: String(row.description),
    cloth: String(row.cloth),
  }
}

export async function listProducts() {
  const rows = await db('products').select().orderBy('name')
  return rows.map(mapProduct)
}

export async function getProductBySlug(slug: string) {
  const row = await db('products').where({ slug }).first()
  return row ? mapProduct(row) : null
}

export async function getProductById(id: string, trx: typeof db = db) {
  const row = await trx('products').where({ id }).first()
  return row ? mapProduct(row) : null
}

const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL']

export async function searchProducts(query: string) {
  const term = `%${query.trim().toLowerCase().replace(/[%_]/g, '')}%`
  const rows = await db('products')
    .where((builder) => {
      builder
        .whereRaw('lower(name) like ?', [term])
        .orWhereRaw('lower(material) like ?', [term])
        .orWhereRaw('lower(fit) like ?', [term])
        .orWhereRaw('lower(colour) like ?', [term])
    })
    .orderBy('name')
  return rows.map(mapProduct)
}

export async function getInventory(productId: string) {
  const rows = await db('inventory').where({ product_id: productId })
  return rows
    .map((row) => ({
      size: String(row.size),
      quantity: Number(row.quantity),
    }))
    .sort(
      (left, right) =>
        SIZE_ORDER.indexOf(left.size) - SIZE_ORDER.indexOf(right.size),
    )
}

export async function checkAvailability(
  productId: string,
  size: string,
  trx: typeof db = db,
): Promise<AvailabilityResult> {
  const checkedAt = new Date().toISOString()
  const product = await getProductById(productId, trx)
  if (!product) {
    return {
      productId,
      size,
      available: null,
      quantity: null,
      checkedAt,
      outcome: 'unknown',
    }
  }

  const row = await trx('inventory').where({ product_id: productId, size }).first()
  if (!row) {
    return {
      productId,
      size,
      available: null,
      quantity: null,
      checkedAt,
      outcome: 'unknown',
    }
  }

  const quantity = Number(row.quantity)
  const available = quantity > 0
  return {
    productId,
    size,
    available,
    quantity,
    checkedAt,
    outcome: available ? 'matched' : 'unmatched',
  }
}

export async function createSession(
  input: {
    id: string
    productId: string | null
    requestedSize: string | null
    budgetNzd: number | null
    credentialId: string | null
  },
  trx: typeof db = db,
) {
  const createdAt = new Date().toISOString()
  await trx('sessions').insert({
    id: input.id,
    product_id: input.productId,
    requested_size: input.requestedSize,
    budget_nzd: input.budgetNzd,
    credential_id: input.credentialId,
    created_at: createdAt,
  })
  return getSession(input.id, trx)
}

export async function getSession(
  id: string,
  trx: typeof db = db,
): Promise<ResearchSession | null> {
  const row = await trx('sessions').where({ id }).first()
  if (!row) return null
  return {
    id: String(row.id),
    productId: row.product_id ? String(row.product_id) : null,
    requestedSize: row.requested_size ? String(row.requested_size) : null,
    budgetNzd: row.budget_nzd == null ? null : Number(row.budget_nzd),
    createdAt: String(row.created_at),
    credentialId: row.credential_id ? String(row.credential_id) : null,
  }
}

export async function addActivity(
  input: {
    sessionId: string | null
    kind: string
    summary: string
    outcome: ActivityEvent['outcome']
  },
  trx: typeof db = db,
) {
  const createdAt = new Date().toISOString()
  const [id] = await trx('activity').insert({
    session_id: input.sessionId,
    kind: input.kind,
    summary: input.summary,
    outcome: input.outcome,
    created_at: createdAt,
  })
  return {
    id: Number(id),
    sessionId: input.sessionId,
    kind: input.kind,
    summary: input.summary,
    outcome: input.outcome,
    createdAt,
  }
}

export async function listActivity(sessionId: string, trx: typeof db = db) {
  const query = trx('activity').select().orderBy('id').where({ session_id: sessionId })
  const rows = await query
  return rows.map(
    (row): ActivityEvent => ({
      id: Number(row.id),
      sessionId: row.session_id ? String(row.session_id) : null,
      kind: String(row.kind),
      summary: String(row.summary),
      outcome: row.outcome,
      createdAt: String(row.created_at),
    }),
  )
}

export async function saveEvidence(record: EvidenceRecord, trx: typeof db = db) {
  await trx('evidence').insert({
    id: record.id,
    session_id: record.sessionId,
    product_id: record.productId,
    requested_size: record.requestedSize,
    budget_nzd: record.budgetNzd,
    delivery_nzd: record.deliveryNzd,
    total_nzd: record.totalNzd,
    size_outcome: record.sizeOutcome,
    budget_outcome: record.budgetOutcome,
    checked_at: record.checkedAt,
    research_complete: record.researchComplete,
  })
  return record
}

export async function getEvidence(
  id: string,
  trx: typeof db = db,
): Promise<EvidenceRecord | null> {
  const row = await trx('evidence').where({ id }).first()
  if (!row) return null
  return {
    id: String(row.id),
    sessionId: String(row.session_id),
    productId: String(row.product_id),
    requestedSize: String(row.requested_size),
    budgetNzd: Number(row.budget_nzd),
    deliveryNzd: Number(row.delivery_nzd),
    totalNzd: Number(row.total_nzd),
    sizeOutcome: row.size_outcome,
    budgetOutcome: row.budget_outcome,
    checkedAt: String(row.checked_at),
    researchComplete: Boolean(row.research_complete),
  }
}

export const DELIVERY_NZD = 8
