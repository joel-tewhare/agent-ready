import { Link } from 'react-router'
import type { ReactNode } from 'react'

export default function RetailerChrome({
  children,
  homeHref = '/shop',
}: {
  children: ReactNode
  homeHref?: string
}) {
  return (
    <div className="site environment-retailer">
      <header className="site-header">
        <Link to={homeHref} className="wordmark">
          Form & Field
        </Link>
        <nav aria-label="Primary">
          <Link to={homeHref}>Collection</Link>
        </nav>
      </header>
      <div className="environment-retailer-body">{children}</div>
    </div>
  )
}
