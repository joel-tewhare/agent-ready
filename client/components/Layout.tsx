import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router'

export default function Layout() {
  const location = useLocation()
  const evidence = location.pathname.startsWith('/evidence/')

  useEffect(() => {
    document.title = 'Form & Field'
  }, [])

  return (
    <div className={evidence ? 'site site-evidence' : 'site'}>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className="site-header">
        <Link to="/shop" className="wordmark">
          Form & Field
        </Link>
        <nav aria-label="Primary">
          <Link to="/shop">Collection</Link>
        </nav>
      </header>
      <main id="content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>Form & Field</p>
        <p>Clothes for warm days, with clear product facts.</p>
      </footer>
    </div>
  )
}
