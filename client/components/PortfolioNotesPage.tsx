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
        <h2>Research Notes</h2>
        <p>
          While some of these are inventive experiences, they are informed by
          public work on how websites can participate when people arrive through
          agents, or when agents operate a site on someone’s behalf.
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
            to agents, including collaborative use in the same interface.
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
        <p className="notes-footnote">
          These sources are research context. Form & Field does not implement
          them, and this project does not treat its own conventions as industry
          standards.
        </p>
      </section>

      <section className="notes-possibilities">
        <h2>Exploring implementation possibilities</h2>
        <p>
          Websites already adapt their frontend to different screen sizes and
          user preferences. Could they also adapt based on how a person or an
          AI agent is experiencing the website?
        </p>

        <h3>URL-based presentation</h3>
        <p>
          Websites can receive information through URL parameters. For example,
          links shared through ChatGPT may include{' '}
          <code>utm_source=chatgpt.com</code>, which identifies a referral
          source.
        </p>
        <p>
          A website could use this information to adapt its presentation for
          visitors arriving through an AI recommendation. Potential future
          conventions could include:
        </p>
        <ul>
          <li>
            <code>?view=agent</code> for an agent-oriented interface.
          </li>
          <li>
            <code>?view=evidence</code> for a representation designed to be
            shared externally.
          </li>
          <li>
            <code>?mode=collaborative</code> for a combined human and agent
            experience.
          </li>
        </ul>

        <h3>Agent-oriented frontend components</h3>
        <p>
          Rather than requiring agents to navigate interfaces designed
          exclusively for people, websites could make purpose-built capabilities
          and frontend components available for agent interaction.
        </p>
        <p>
          These could support activities such as product research, availability
          checks and the presentation of observed outcomes, while drawing from
          the same underlying information as the conventional frontend.
        </p>

        <h3>Portable website experiences</h3>
        <p>
          Website-generated content could become part of an experience taking
          place outside the website itself.
        </p>
        <p>
          This might include captured visual representations, structured product
          information or interactive components presented within an external
          application.
        </p>
        <p>
          It creates an opportunity for websites to retain elements of their own
          design identity even when people experience them indirectly.
        </p>

        <h3>Collaborative frontend experiences</h3>
        <p>
          A person arriving at a website after an agent has completed research
          could be presented with relevant findings alongside the conventional
          frontend.
        </p>
        <p>
          This would require an appropriate mechanism for transferring or
          restoring context between environments.
        </p>

        <h3>Shared foundations</h3>
        <p>
          These approaches do not necessarily require separate websites.
          Different frontend experiences could share the same underlying data,
          capabilities and design foundations, adapting their presentation to
          the interaction context.
        </p>
        <p>
          I think this opens up some interesting possibilities, especially for
          businesses, who could maintain strong brand identity even if their
          normal frontend is not being experienced by a user directly.
        </p>
      </section>

      <section>
        <h2>How the retailer is operated</h2>
        <p>
          Form & Field publishes a capability contract for its catalogue and
          research operations. The simulated operator is a bounded local
          runner. It reads that published contract, authenticates with a
          server-held demonstration client credential, obtains a short-lived
          operator credential through the published issuance operation, and
          then invokes the published protected research operation with that
          credential. Public catalogue information stays public. Research,
          evidence, and activity are protected. A local demonstration trigger
          can start that runner. The trigger is not itself authority.
        </p>
        <p>
          The external identity ecosystem is simulated. Visiting a delegated
          page is not authority. The demonstration client credential stays on
          the server. This project does not provide a general-purpose OpenAPI
          execution engine.
        </p>
        <p>
          Evidence is one retailer record. The same record can be read as JSON
          or as a Form & Field note, according to the request’s media
          preferences. Mediated receipt places that note in an isolated frame.
          Continuation uses a separate expiring handoff. A research session
          identifier is not continuation authority. Research is still not a
          purchase.
        </p>
      </section>

      <section>
        <h2>Security considerations</h2>
        <p>
          Handoffs can be reused until they expire, so a copied token can be
          replayed during that short period. The server stores operator
          credentials and handoffs as hashes, omits reusable tokens from logs,
          and keeps protected responses out of shared caches. The browser keeps
          the current handoff in tab session storage so continuation can be
          reused until expiry. That browser-held value is real authority, not
          ordinary presentation memory. Stronger production alternatives
          include single-use redemption into a limited-purpose browser session.
        </p>
        <p>
          The seeded demonstration client credential is a local stand-in, not a
          production secret. Demonstration services answer this computer only.
          Local development serving does not expose the demonstration
          credential file or the protected database.
        </p>
      </section>

      <section>
        <h2>Security proof</h2>
        <p>
          The demonstration checks that public catalogue reads stay public;
          missing, expired, or unrelated authority is refused; a session
          identifier alone does not open continuation or evidence; invalid
          JSON research input, a non-empty demonstration request in an
          unsupported format, and failed writes leave no research records;
          evidence negotiation honours explicit JSON, HTML, exclusions, and
          compatible media ranges with the same access rule; the local
          demonstration
          runner obtains an operator credential and presents it to the
          protected research operation; and a refused or unpublished protected
          operation cannot be completed by that runner.
        </p>
        <p>
          These checks cover the local portfolio demonstration. They are not
          production assurance, a live identity review, or proof against a
          copied handoff before expiry.
        </p>
      </section>

      <section>
        <h2>Limitations and boundaries</h2>
        <p>
          This project does not connect a live external AI host, take payment,
          or treat a referral, session link, portfolio action, preview, or
          frontend route as authority. Simulated environments stay labelled.
          Direct Form & Field use remains complete without Agent-Ready
          explanation. In this local demonstration, automated research limits
          can retain expired in-memory entries until the process ends. That
          residual does not change the accepted local scope.
        </p>
      </section>

      <p className="notes-return">
        <Link to={returnTo}>Return to experience</Link>
      </p>
    </article>
  )
}
