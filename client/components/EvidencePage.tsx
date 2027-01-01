import { Link, useParams } from 'react-router'
import { useEvidence } from '../hooks/useCatalogue.ts'
import { formatCheckedAt, formatNzd } from '../lib/presentation.ts'
import ProductVisual from './ProductVisual.tsx'

export default function EvidencePage() {
  const { id = '' } = useParams()
  const { data, isLoading, error } = useEvidence(id)

  if (isLoading) return <p className="status">Preparing the research note…</p>
  if (error || !data?.product) {
    return <p className="status">This research note could not be loaded.</p>
  }

  const { evidence, product, currentAvailability } = data

  return (
    <article className="evidence-sheet">
      <p className="eyebrow">Form & Field research note</p>
      <h1>{product.name}</h1>
      <p className="lede">
        Prepared for someone reviewing this piece away from the shop. This note
        records what was checked. It is not a purchase.
      </p>
      <ProductVisual
        name={product.name}
        colour={product.colour}
        cloth={product.cloth}
        large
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
        <Link to={`/continue/${evidence.sessionId}`}>Continue on the site</Link>
        {' · '}
        <Link to={`/products/${product.slug}`}>View the product</Link>
      </p>
    </article>
  )
}
