import { Link, useSearchParams } from 'react-router'
import { useProducts } from '../hooks/useCatalogue.ts'
import { formatNzd, isReferralVisit } from '../lib/presentation.ts'
import ProductVisual from './ProductVisual.tsx'

export default function CataloguePage() {
  const { data, isLoading, error } = useProducts()
  const [params] = useSearchParams()
  const referred = isReferralVisit(`?${params.toString()}`)

  if (isLoading) return <p className="status">Loading the collection…</p>
  if (error || !data) {
    return <p className="status">The collection could not be loaded.</p>
  }

  return (
    <div className="page">
      {referred ? (
        <section className="referral-panel" aria-labelledby="referral-heading">
          <p className="eyebrow">Referred visit</p>
          <h1 id="referral-heading">The current collection</h1>
          <p>
            You arrived from a recommendation. These are the pieces available to
            browse now. Open any garment for material, fit, size, and price.
          </p>
        </section>
      ) : (
        <section className="hero">
          <p className="eyebrow">The collection</p>
          <h1>Clothes with room to move.</h1>
          <p>
            A small wardrobe of linen, cotton, and canvas. Each piece lists
            colour, material, fit, and price before you choose a size.
          </p>
        </section>
      )}

      <ul className="product-grid">
        {data.map((product) => (
          <li key={product.id}>
            <Link
              to={
                referred
                  ? `/products/${product.slug}?utm_source=chatgpt.com`
                  : `/products/${product.slug}`
              }
              className="product-card"
            >
              <ProductVisual
                name={product.name}
                colour={product.colour}
                cloth={product.cloth}
              />
              <div>
                <h2>{product.name}</h2>
                <p>
                  {product.colour} · {product.material} · {product.fit}
                </p>
                <p className="price">{formatNzd(product.priceNzd)}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
