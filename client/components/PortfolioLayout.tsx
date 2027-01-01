import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { contexts } from '../lib/contexts.ts'

export default function PortfolioLayout() {
  const location = useLocation()
  const onContext = contexts.some(
    (context) =>
      location.pathname === `/portfolio/${context.id}` ||
      location.pathname.startsWith(`/portfolio/${context.id}/`),
  )

  return (
    <div className="folio">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className="folio-header">
        <Link to="/portfolio" className="folio-mark">
          Agent-ready
        </Link>
        <nav aria-label="Portfolio">
          <Link to="/portfolio">Investigation</Link>
          <Link to="/portfolio/notes">Notes</Link>
        </nav>
      </header>
      {onContext ? (
        <nav className="context-nav" aria-label="Interaction contexts">
          {contexts.map((context, index) => (
            <NavLink
              key={context.id}
              to={`/portfolio/${context.id}`}
              className={({ isActive }) =>
                isActive ? 'context-nav-link is-active' : 'context-nav-link'
              }
            >
              {String(index + 1).padStart(2, '0')} {context.name}
            </NavLink>
          ))}
        </nav>
      ) : null}
      <main id="content">
        <Outlet />
      </main>
    </div>
  )
}
