import { Link, Outlet } from 'react-router'

export default function PortfolioLayout() {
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
      <main id="content">
        <Outlet />
      </main>
    </div>
  )
}
