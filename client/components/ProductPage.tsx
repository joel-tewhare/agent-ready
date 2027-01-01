import { useState, type ReactNode } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { useCheckAvailability, useProduct } from '../hooks/useCatalogue.ts'
import {
  formatCheckedAt,
  formatNzd,
  isReferralVisit,
  outcomeLabel,
} from '../lib/presentation.ts'
import ProductVisual from './ProductVisual.tsx'

export default function ProductPage({
  slug: slugProp,
  prepared,
  collectionHref = '/shop',
  onShopInteract,
}: {
  slug?: string
  prepared?: ReactNode
  collectionHref?: string
  onShopInteract?: () => void
}) {
  const { slug: slugParam = '' } = useParams()
  const slug = slugProp ?? slugParam
  const [params] = useSearchParams()
  const referred = isReferralVisit(`?${params.toString()}`)
  const { data, isLoading, error } = useProduct(slug)
  const check = useCheckAvailability()
  const [size, setSize] = useState('L')

  function selectSize(nextSize: string) {
    setSize(nextSize)
    check.reset()
    onShopInteract?.()
  }

  if (isLoading) return <p className="status">Loading this piece…</p>
  if (error || !data) {
    return (
      <p className="status">
        This product could not be loaded.{' '}
        <Link to={collectionHref}>Return to the collection</Link>
      </p>
    )
  }

  const { product, inventory } = data

  return (
    <article className="page product-page">
      {referred ? (
        <section className="referral-panel">
          <p className="eyebrow">Referred visit</p>
          <h1>{product.name}</h1>
          <p>
            {product.material}, {product.fit} fit, {formatNzd(product.priceNzd)}.
            Delivery is calculated separately. Choose a size to check
            availability.
          </p>
        </section>
      ) : null}

      <div className="product-layout">
        <ProductVisual
          name={product.name}
          colour={product.colour}
          cloth={product.cloth}
          large
        />
        <div className="product-copy">
          {!referred ? <h1>{product.name}</h1> : null}
          <p className="price">{formatNzd(product.priceNzd)}</p>
          <p>{product.description}</p>
          <dl className="fact-list">
            <div>
              <dt>Colour</dt>
              <dd>{product.colour}</dd>
            </div>
            <div>
              <dt>Material</dt>
              <dd>{product.material}</dd>
            </div>
            <div>
              <dt>Fit</dt>
              <dd>{product.fit}</dd>
            </div>
          </dl>

          <fieldset>
            <legend>Size</legend>
            <div className="size-row">
              {inventory.map((row) => (
                <label key={row.size}>
                  <input
                    type="radio"
                    name="size"
                    value={row.size}
                    checked={size === row.size}
                    onChange={() => selectSize(row.size)}
                  />
                  {row.size}
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="button"
            onClick={() => {
              onShopInteract?.()
              check.mutate({ productId: product.id, size })
            }}
          >
            Check size {size}
          </button>
          {check.data ? (
            <p className="status" role="status">
              {outcomeLabel(check.data.result.outcome)}.{' '}
              {check.data.result.available
                ? `Size ${check.data.result.size} is available.`
                : check.data.result.outcome === 'unknown'
                  ? `Size ${check.data.result.size} could not be confirmed.`
                  : `Size ${check.data.result.size} is not available.`}{' '}
              Checked {formatCheckedAt(check.data.result.checkedAt)}. This check
              does not reserve the piece or start a purchase.
            </p>
          ) : null}
          {check.error ? (
            <p className="status">The size check could not be completed.</p>
          ) : null}
          {prepared}
        </div>
      </div>
    </article>
  )
}
