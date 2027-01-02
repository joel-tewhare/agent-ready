import { useParams } from 'react-router'
import { useEvidence } from '../hooks/useCatalogue.ts'
import { readRememberedHandoff } from '../lib/journey.ts'
import EvidenceNote from './EvidenceNote.tsx'

export default function EvidencePage() {
  const { id = '' } = useParams()
  const handoff = readRememberedHandoff()
  const { data, isLoading, error } = useEvidence(id)

  if (!handoff) {
    return (
      <p className="status">
        This research note can be opened only with current continuation
        authority.
      </p>
    )
  }
  if (isLoading) return <p className="status">Preparing the research note…</p>
  if (error || !data?.product) {
    return (
      <p className="status">
        This research note could not be opened. The continuation may have
        expired.
      </p>
    )
  }

  return (
    <EvidenceNote
      evidence={data.evidence}
      product={data.product}
      currentAvailability={data.currentAvailability}
      continueHref="/continue"
      productHref={`/products/${data.product.slug}`}
    />
  )
}
