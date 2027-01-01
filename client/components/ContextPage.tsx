import { Link, useParams } from 'react-router'
import { getContext } from '../lib/contexts.ts'
import EnvironmentStage from './EnvironmentStage.tsx'
import NotFoundPage from './NotFoundPage.tsx'

export default function ContextPage() {
  const { context: contextId } = useParams()
  const context = getContext(contextId)

  if (!context) return <NotFoundPage />

  return (
    <div className="folio-page context-page">
      <p className="folio-kicker">{context.environment}</p>
      <h1>{context.name}</h1>
      <p className="folio-lede">{context.summary}</p>
      <p className="folio-honesty">{context.honesty}</p>
      <p className="folio-actions">
        <a
          href={`/preview/${context.id}`}
          target="_blank"
          rel="noreferrer"
        >
          Preview full screen
        </a>
        <Link to="/portfolio">Return to the investigation</Link>
      </p>
      <EnvironmentStage contextId={context.id} />
    </div>
  )
}
