import { Link } from 'react-router'
import { formatCheckedAt, formatNzd } from '../lib/presentation.ts'
import type { AvailabilityResult, EvidenceRecord, Product } from '../../models/catalogue.ts'
import ProductVisual from './ProductVisual.tsx'

export default function EvidenceNote({
  evidence,
  product,
  currentAvailability,
  continueHref,
  productHref,
  compact = false,
}: {
  evidence: EvidenceRecord
  product: Product
  currentAvailability: AvailabilityResult | null
  continueHref: string
  productHref: string
  compact?: boolean
}) {
  const Title = compact ? 'h2' : 'h1'

  return (
    <article className={compact ? 'evidence-sheet evidence-sheet-compact' : 'evidence-sheet'}>
      <p className="eyebrow">Form & Field research note</p>
      <Title>{product.name}</Title>
      <p className="lede">
        Prepared for someone reviewing this piece away from the shop. This note
        records what was checked. It is not a purchase.
      </p>
      <ProductVisual
        name={product.name}
        colour={product.colour}
        cloth={product.cloth}
        large={!compact}
      />
      <dl className="fact-list">
        <div>
          <dt>Colour</dt>
          <dd>{product.colour}</dd>
        </div>
        <div>
          <dt>Material and fit</dt>
          <dd>
            {product.material}, {product.fit}
          </dd>
        </div>
        <div>
          <dt>Requested size</dt>
          <dd>
            {evidence.sizeOutcome === 'unknown'
              ? `Size ${evidence.requestedSize} could not be confirmed`
              : evidence.sizeOutcome === 'matched'
                ? `Size ${evidence.requestedSize} was available`
                : `Size ${evidence.requestedSize} was not available`}
          </dd>
        </div>
        <div>
          <dt>Price and delivery</dt>
          <dd>
            {formatNzd(evidence.totalNzd - evidence.deliveryNzd)} +{' '}
            {formatNzd(evidence.deliveryNzd)} delivery ={' '}
            {formatNzd(evidence.totalNzd)}
          </dd>
        </div>
        <div>
          <dt>Budget</dt>
          <dd>
            {evidence.budgetOutcome === 'matched'
              ? `Within ${formatNzd(evidence.budgetNzd)}`
              : evidence.budgetOutcome === 'unmatched'
                ? `Over ${formatNzd(evidence.budgetNzd)}`
                : `Could not compare with ${formatNzd(evidence.budgetNzd)}`}
          </dd>
        </div>
        <div>
          <dt>Checked</dt>
          <dd>{formatCheckedAt(evidence.checkedAt)}</dd>
        </div>
      </dl>
      <p>
        Availability may change after this check.
        {currentAvailability
          ? currentAvailability.outcome === 'unknown'
            ? ` Current size ${evidence.requestedSize} could not be confirmed.`
            : ` Current size ${evidence.requestedSize} is ${
                currentAvailability.available ? 'available' : 'not available'
              }.`
          : ''}
      </p>
      <p>
        Research is {evidence.researchComplete ? 'complete' : 'incomplete'}. No
        cart change, order, or payment has been made.
      </p>
      <p>
        <Link to={continueHref}>Continue on the site</Link>
        {' · '}
        <Link to={productHref}>View the product</Link>
      </p>
    </article>
  )
}
