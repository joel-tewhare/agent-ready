import { useLocation, useParams } from 'react-router'
import { contexts, getContext } from '../lib/contexts.ts'
import EnvironmentStage from './EnvironmentStage.tsx'
import NotFoundPage from './NotFoundPage.tsx'

export default function ContextPage() {
  const location = useLocation()
  const { slug } = useParams()
  const contextId = location.pathname.split('/')[2]
  const context = getContext(contextId)

  if (!context) return <NotFoundPage />

  const index = contexts.findIndex((item) => item.id === context.id) + 1
  const previewHref =
    context.id === 'direct' ? '/shop' : `/preview/${context.id}`
  const shopView = location.pathname.includes('/products/')
    ? 'product'
    : location.pathname.endsWith('/shop') ||
        location.pathname.endsWith('/collection')
      ? 'catalogue'
      : 'environment'

  return (
    <div className="folio-page context-page">
      <div className="context-toolbar">
        <div>
          <h1>{context.name}</h1>
          <p>{context.summary}</p>
        </div>
        <a
          className="preview-action"
          href={previewHref}
          target="_blank"
          rel="noreferrer"
        >
          Open environment
        </a>
      </div>
      <EnvironmentStage
        contextId={context.id}
        slug={slug}
        shopView={shopView}
      />
      <p className="context-footnote">
        {String(index).padStart(2, '0')} / 05 · {context.honesty}
      </p>
    </div>
  )
}
