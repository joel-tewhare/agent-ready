import { Link } from 'react-router'
import CataloguePage from './CataloguePage.tsx'
import ReviewPage from './ReviewPage.tsx'
import type { ContextId } from '../lib/contexts.ts'

export default function EnvironmentStage({
  contextId,
  preview = false,
}: {
  contextId: ContextId
  preview?: boolean
}) {
  if (contextId === 'direct') {
    return (
      <div className="environment environment-browser">
        <p className="environment-label">Simulated browser · Form & Field</p>
        <div className="environment-shop">
          <CataloguePage />
        </div>
      </div>
    )
  }

  if (contextId === 'referred') {
    return (
      <div className="environment environment-assistant">
        <p className="environment-label">Simulated assistant · not a live host</p>
        <div className="conversation">
          <p className="conversation-from">You</p>
          <p>I need a relaxed linen shirt I can wear in warm weather.</p>
          <p className="conversation-from">Assistant</p>
          <p>
            Form & Field has a relaxed linen shirt in olive. I can send you to
            the shop. This recommendation does not reserve anything or grant
            special access.
          </p>
          <p>
            <Link to="/?utm_source=chatgpt.com">Open Form & Field</Link>
          </p>
        </div>
      </div>
    )
  }

  if (contextId === 'delegated') {
    return (
      <div className="environment environment-operator">
        <p className="environment-label">
          Simulated operator · retailer checks are real
        </p>
        <ReviewPage />
      </div>
    )
  }

  if (contextId === 'mediated') {
    return (
      <div className="environment environment-conversation">
        <p className="environment-label">
          Simulated conversation · retailer note appears after research
        </p>
        <div className="conversation">
          <p className="conversation-from">Assistant</p>
          <p>
            I asked Form & Field to check a relaxed linen shirt in size L against
            a delivered budget of NZ$150. The shop can return a research note
            here. That note is not a purchase.
          </p>
          <article className="note-placeholder">
            <p className="eyebrow">Form & Field research note</p>
            <h2>The retailer representation belongs here</h2>
            <p>
              After a delegated run, the same Form & Field note can be read in
              this conversation. The live note is produced by the shop, not by
              the assistant.
            </p>
            {preview ? null : (
              <p>
                <Link to="/portfolio/delegated">Run the research first</Link>
              </p>
            )}
          </article>
        </div>
      </div>
    )
  }

  return (
    <div className="environment environment-return">
      <p className="environment-label">Form & Field · collaborative return</p>
      <section className="continue-page">
        <p className="eyebrow">Prepared research</p>
        <h1>Inspect, continue, or take over</h1>
        <p>
          This context appears only when a real research session exists. The
          human can review what the shop recorded, check current facts, and
          continue with ordinary controls.
        </p>
        <p>
          No session is attached to this view. Run delegated research, then
          follow the continuation link from that demonstration.
        </p>
        <p>
          <Link to="/">Browse the collection directly</Link>
        </p>
      </section>
    </div>
  )
}
