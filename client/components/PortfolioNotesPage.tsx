import { Link } from 'react-router'
import { contextOverviews, projectIntro } from '../lib/project.ts'
import ContextIcon from './ContextIcon.tsx'

export default function PortfolioNotesPage() {
  return (
    <article className="folio-page folio-notes">
      <p className="folio-kicker">Project notes</p>
      <h1>{projectIntro.title}</h1>
      <p className="folio-lede">{projectIntro.body}</p>

      <section className="notes-contexts" aria-labelledby="notes-contexts-heading">
        <h2 id="notes-contexts-heading">Five ways to experience the web</h2>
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

      <section>
        <h2>Engineering foundations</h2>
        <p>
          Product truth stays on the retailer. Portfolio navigation, environment
          previews, and referral signals change presentation only. Research is
          not a purchase. Historical notes keep their check time; current stock
          is a separate fact.
        </p>
      </section>
      <section>
        <h2>Industry research and influences</h2>
        <p>
          The investigation is informed by work on agent-operated websites,
          structured capabilities, and merchant representations. Those
          influences remain research context, not claimed industry standards.
        </p>
      </section>
      <section>
        <h2>Original frontend design experiments</h2>
        <p>
          Referral-aware presentation, capture-friendly research notes, session
          continuation, and the five contextual environments are original
          conventions for this investigation.
        </p>
      </section>
      <section>
        <h2>Established, simulated, and experimental behaviour</h2>
        <p>
          Catalogue, product facts, size checks, referral presentation, recorded
          research, research notes, and session continuation are established
          retailer behaviour. Browser, assistant, operator, and conversation
          environments are labelled stand-ins. No live external AI host is
          connected.
        </p>
      </section>
      <section>
        <h2>Limitations and boundaries</h2>
        <p>
          This project does not connect a live external AI host, take payment,
          or treat a referral or session link as authority. Simulated
          environments demonstrate participation without becoming assistant,
          browser, or operator products.
        </p>
      </section>

      <p className="notes-return">
        <Link to="/portfolio/direct">Return to experience</Link>
      </p>
    </article>
  )
}
