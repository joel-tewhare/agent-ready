import { useEffect } from 'react'
import { Link } from 'react-router'
import { contextOverviews, projectIntro } from '../lib/project.ts'
import ContextIcon from './ContextIcon.tsx'

export default function HomePage() {
  useEffect(() => {
    document.title = 'Agent-Ready'
  }, [])

  return (
    <div className="instrument home">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <main id="content" className="home-main">
        <section className="home-intro">
          <h1>{projectIntro.title}</h1>
          <p>{projectIntro.body}</p>
          <Link className="start-action" to="/portfolio/direct">
            Get started
            <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section className="home-contexts" aria-labelledby="contexts-heading">
          <h2 id="contexts-heading">Five ways to experience the web</h2>
          <ol>
            {contextOverviews.map((context) => (
              <li key={context.id}>
                <ContextIcon id={context.id} />
                <div>
                  <h3>{context.name}</h3>
                  <p>{context.explanation}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  )
}
