import { Navigate, useLocation, useParams } from 'react-router'
import { getContext } from '../lib/contexts.ts'
import EnvironmentStage from './EnvironmentStage.tsx'
import NotFoundPage from './NotFoundPage.tsx'

export default function PreviewPage() {
  const location = useLocation()
  const { slug } = useParams()
  const contextId = location.pathname.split('/')[2]
  const context = getContext(contextId)

  if (!context) {
    return (
      <div className="preview-shell">
        <NotFoundPage />
      </div>
    )
  }

  if (context.id === 'direct') {
    return <Navigate to="/shop" replace />
  }

  const shopView = location.pathname.includes('/products/')
    ? 'product'
    : location.pathname.endsWith('/shop') ||
        location.pathname.endsWith('/collection')
      ? 'catalogue'
      : 'environment'

  return (
    <div className={`preview-shell preview-${context.id}`}>
      <EnvironmentStage
        contextId={context.id}
        preview
        slug={slug}
        shopView={shopView}
      />
    </div>
  )
}
