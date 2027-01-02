import { Link } from 'react-router'
import { useRunResearch } from '../hooks/useCatalogue.ts'
import { rememberResearch } from '../lib/journey.ts'
import { formatCheckedAt, outcomeLabel } from '../lib/presentation.ts'
import { useEffect } from 'react'

export default function ReviewPage() {
  const research = useRunResearch()

  useEffect(() => {
    if (research.data?.sessionId) {
      rememberResearch(
        research.data.sessionId,
        research.data.evidence?.id ?? null,
        research.data.handoff?.token ?? null,
      )
    }
  }, [research.data])

  return (
    <section className="page review-page">
      <p className="eyebrow">Demonstration</p>
      <h1>Repeat the delegated research</h1>
      <p>
        This surface is for a reviewer. It runs a controlled research request
        against the shop’s own catalogue. It is not a live external assistant,
        and it is not part of ordinary shopping.
      </p>
      <p>
        The request looks for a relaxed linen shirt in size L, with a delivered
        budget of NZ$150. Each run performs a real search, detail retrieval,
        size check, and delivery calculation.
      </p>
      <button
        type="button"
        onClick={() =>
          research.mutate({
            query: 'relaxed linen',
            size: 'L',
            budgetNzd: 150,
          })
        }
      >
        Run research demonstration
      </button>
      {research.isPending ? <p className="status">Running the checks…</p> : null}
      {research.error ? (
        <p className="status">The demonstration could not be completed.</p>
      ) : null}
      {research.data && !research.data.evidence ? (
        <p className="status">{research.data.message ?? 'No product matched.'}</p>
      ) : null}
      {research.data?.evidence && research.data.availability ? (
        <div className="review-result">
          <h2>Observed results</h2>
          <p>
            Size {research.data.availability.size}:{' '}
            {outcomeLabel(research.data.availability.outcome)}. Checked{' '}
            {formatCheckedAt(research.data.availability.checkedAt)}.
          </p>
          <ol className="activity-list">
            {(research.data.activity ?? []).map((event) => (
              <li key={event.id}>
                <strong>{outcomeLabel(event.outcome)}</strong>
                <span>{event.summary}</span>
              </li>
            ))}
          </ol>
          <p>
            <Link to={`/evidence/${research.data.evidence.id}`}>
              Open the research note
            </Link>
            {' · '}
            <Link to="/continue">Continue with this research</Link>
          </p>
        </div>
      ) : null}
    </section>
  )
}
