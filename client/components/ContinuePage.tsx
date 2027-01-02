import { Link } from 'react-router'
import { useSession } from '../hooks/useCatalogue.ts'
import { readRememberedHandoff, readRememberedSession } from '../lib/journey.ts'
import { formatCheckedAt, outcomeLabel } from '../lib/presentation.ts'

export default function ContinuePage() {
  const sessionId = readRememberedSession() ?? ''
  const handoff = readRememberedHandoff()
  const { data, isLoading, error } = useSession(sessionId)

  if (!handoff || !sessionId) {
    return (
      <section className="page">
        <h1>No prepared research was found</h1>
        <p>
          Continuation opens only with current authority for recorded research.
          You can still browse the collection directly.
        </p>
        <p>
          <Link to="/shop">Go to the collection</Link>
        </p>
      </section>
    )
  }

  if (isLoading) return <p className="status">Looking for prepared research…</p>
  if (error || !data) {
    return (
      <section className="page">
        <h1>Prepared research could not be opened</h1>
        <p>
          The continuation may have expired, or it does not belong to this
          research. You can still browse the collection directly.
        </p>
        <p>
          <Link to="/shop">Go to the collection</Link>
        </p>
      </section>
    )
  }

  return (
    <section className="page continue-page">
      <p className="eyebrow">Prepared research</p>
      <h1>Continue from the checks already made</h1>
      <p>
        These notes come from work this shop actually recorded. Current stock
        should be checked again before any later decision.
      </p>
      {data.product ? (
        <p>
          <Link to={`/products/${data.product.slug}`}>{data.product.name}</Link>
          {data.session.requestedSize
            ? ` · requested size ${data.session.requestedSize}`
            : ''}
        </p>
      ) : null}
      <ol className="activity-list">
        {data.activity.map((event) => (
          <li key={event.id}>
            <strong>{outcomeLabel(event.outcome)}</strong>
            <span>{event.summary}</span>
            <time dateTime={event.createdAt}>
              {formatCheckedAt(event.createdAt)}
            </time>
          </li>
        ))}
      </ol>
    </section>
  )
}
