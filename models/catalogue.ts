export interface Product {
  id: string
  slug: string
  name: string
  colour: string
  priceNzd: number
  material: string
  fit: string
  description: string
  cloth: string
}

export interface InventoryRow {
  productId: string
  size: string
  quantity: number
}

export interface ActivityEvent {
  id: number
  sessionId: string | null
  kind: string
  summary: string
  outcome: 'matched' | 'unmatched' | 'unknown' | 'recorded'
  createdAt: string
}

export interface ResearchSession {
  id: string
  productId: string | null
  requestedSize: string | null
  budgetNzd: number | null
  createdAt: string
  credentialId: string | null
}

export interface AvailabilityResult {
  productId: string
  size: string
  available: boolean | null
  quantity: number | null
  checkedAt: string
  outcome: 'matched' | 'unmatched' | 'unknown'
}

export interface EvidenceRecord {
  id: string
  sessionId: string
  productId: string
  requestedSize: string
  budgetNzd: number
  deliveryNzd: number
  totalNzd: number
  sizeOutcome: 'matched' | 'unmatched' | 'unknown'
  budgetOutcome: 'matched' | 'unmatched' | 'unknown'
  checkedAt: string
  researchComplete: boolean
}
