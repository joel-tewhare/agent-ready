import { useParams } from 'react-router'
import { getContext } from '../lib/contexts.ts'
import EnvironmentStage from './EnvironmentStage.tsx'
import NotFoundPage from './NotFoundPage.tsx'

export default function PreviewPage() {
  const { context: contextId } = useParams()
  const context = getContext(contextId)

  if (!context) {
    return (
      <div className="preview-shell">
        <NotFoundPage />
      </div>
    )
  }

  return (
    <div className="preview-shell">
      <EnvironmentStage contextId={context.id} preview />
    </div>
  )
}
