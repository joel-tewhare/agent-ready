import { Link } from 'react-router'
import { restoredExperiencePath } from '../lib/journey.ts'
import { contextOverviews, projectIntro } from '../lib/project.ts'
import ContextIcon from './ContextIcon.tsx'

export default function PortfolioNotesPage() {
  const returnTo = restoredExperiencePath()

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
          Form & Field owns product truth. Catalogue facts, size checks,
          delivery calculations, recorded activity, research notes, and session
          records come from the retailer. Agent-Ready presents those records; it
          does not invent them.
        </p>
        <p>
          A referral signal, portfolio action, or environment preview may change
          presentation only. None of those signals grants authority. Research
          can record what the shop checked. It does not add a cart item, place
          an order, or take payment.
        </p>
        <p>
          A research note keeps the time of its checks. Current stock is a
          separate fact and is shown again before any later decision.
        </p>
      </section>

      <section>
        <h2>Industry research and influences</h2>
        <p>
          The investigation is informed by public work on how websites can
          participate when people arrive through agents, or when agents operate
          a site on someone’s behalf. These sources are research context. Form
          & Field does not implement them, and this project does not treat its
          own conventions as industry standards.
        </p>
        <ul className="notes-refs">
          <li>
            <a
              href="https://modelcontextprotocol.io/"
              target="_blank"
              rel="noreferrer"
            >
              Model Context Protocol
            </a>
            {' '}
            describes an open way for AI applications to connect to external
            tools and data. It informs the Delegated idea of discoverable
            retailer capabilities and observed outcomes.
          </li>
          <li>
            <a
              href="https://webmachinelearning.github.io/webmcp/"
              target="_blank"
              rel="noreferrer"
            >
              WebMCP
            </a>
            {' '}
            is a Community Group proposal for pages to expose JavaScript tools
            to agents, including collaborative use in the same interface. It is
            not a finished web standard, and this project does not implement
            it.
          </li>
          <li>
            <a
              href="https://modelcontextprotocol.io/extensions/apps/overview"
              target="_blank"
              rel="noreferrer"
            >
              MCP Apps
            </a>
            {' '}
            describes tools that can present an interactive interface inside a
            host application. That boundary is relevant to Mediated, where a
            retailer representation is received away from the shop.
          </li>
          <li>
            <a
              href="https://news.microsoft.com/source/features/company-news/introducing-nlweb-bringing-conversational-interfaces-directly-to-the-web/"
              target="_blank"
              rel="noreferrer"
            >
              NLWeb
            </a>
            {' '}
            explores natural-language access to website content for people and
            agents, often using structured data the site already publishes.
          </li>
          <li>
            <a href="https://schema.org/Product" target="_blank" rel="noreferrer">
              Schema.org Product
            </a>
            {' '}
            is a widely used vocabulary for product facts such as name, offer,
            and availability. Form & Field keeps those facts in its own
            catalogue rather than publishing this markup.
          </li>
        </ul>
      </section>

      <section>
        <h2>Original frontend design experiments</h2>
        <p>
          The five contextual environments are original compositions for this
          investigation: independent storefront use, arrival from a
          recommendation, operator research, a research note received elsewhere,
          and return with prepared work.
        </p>
        <p>
          Referral-aware presentation uses only what the arrival signal
          communicates. The research note is composed as a Form & Field
          representation, not a bare activity log. Continuation appears only
          when a real session exists, then yields to ordinary shopping.
        </p>
        <p>
          The Agent-Ready homepage, guided interface, and project notes use an
          original midnight-instrument identity, distinct from Form & Field.
          That identity was informed by precision-instrument references such as
          Linear and Mercury on{' '}
          <a
            href="https://styles.refero.design/"
            target="_blank"
            rel="noreferrer"
          >
            Refero Styles
          </a>
          . Those references informed original work; they were not reproduced.
        </p>
      </section>

      <section>
        <h2>Established, simulated, and experimental behaviour</h2>
        <p>
          Catalogue browsing, product facts, size checks, referral presentation,
          recorded research, research notes, and session continuation are
          established retailer behaviour.
        </p>
        <p>
          The browser, assistant, operator, and conversation settings are
          labelled stand-ins. They demonstrate participation without becoming
          browser, assistant, or operator products. No live external AI host is
          connected.
        </p>
        <p>
          The referral query, research-note continuation, and five-context
          framing are experimental conventions for this investigation.
        </p>
      </section>

      <section>
        <h2>Limitations and boundaries</h2>
        <p>
          This project does not connect a live external AI host, take payment,
          or treat a referral, session link, portfolio action, or preview as
          authority. Simulated environments stay labelled. Direct Form & Field
          use remains complete without Agent-Ready explanation.
        </p>
      </section>

      <p className="notes-return">
        <Link to={returnTo}>Return to experience</Link>
      </p>
    </article>
  )
}
