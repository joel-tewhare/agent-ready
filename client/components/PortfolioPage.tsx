import { Link } from 'react-router'
import { contexts } from '../lib/contexts.ts'

export default function PortfolioPage() {
  return (
    <div className="folio-page">
      <p className="folio-kicker">Portfolio investigation</p>
      <h1>A retailer designed for direct use, and for indirect experience.</h1>
      <p className="folio-lede">
        Agent-ready asks how an independent clothing shop can remain an excellent
        human storefront while also participating in experiences that begin
        somewhere else. Form & Field is the retailer. The five contexts below
        are ways that shop can be encountered.
      </p>

      <ol className="context-index">
        {contexts.map((context, index) => (
          <li key={context.id}>
            <p className="folio-kicker">
              {String(index + 1).padStart(2, '0')} · {context.environment}
            </p>
            <h2>{context.name}</h2>
            <p>{context.summary}</p>
            <p className="folio-honesty">{context.honesty}</p>
            <p className="folio-actions">
              <Link to={`/portfolio/${context.id}`}>Enter this context</Link>
              <a
                href={context.id === 'direct' ? '/' : `/preview/${context.id}`}
                target="_blank"
                rel="noreferrer"
              >
                Preview full screen
              </a>
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
