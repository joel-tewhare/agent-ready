import { useParams } from 'react-router'
import { useEvidence } from '../hooks/useCatalogue.ts'
import EvidenceNote from './EvidenceNote.tsx'

export default function EvidencePage() {
  const { id = '' } = useParams()
  const { data, isLoading, error } = useEvidence(id)

  if (isLoading) return <p className="status">Preparing the research note…</p>
  if (error || !data?.product) {
    return <p className="status">This research note could not be loaded.</p>
  }

  return (
    <EvidenceNote
      evidence={data.evidence}
      product={data.product}
      currentAvailability={data.currentAvailability}
      continueHref={`/continue/${data.evidence.sessionId}`}
      productHref={`/products/${data.product.slug}`}
    />
  )
}
