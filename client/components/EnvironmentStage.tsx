import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import {
  useEvidenceHtml,
  useProduct,
  useRunResearch,
  useSession,
} from '../hooks/useCatalogue.ts'
import {
  readRememberedEvidence,
  readRememberedHandoff,
  readRememberedSession,
  rememberResearch,
} from '../lib/journey.ts'
import { collectionHref, productHref } from '../lib/paths.ts'
import {
  formatCheckedAt,
  formatNzd,
  isReferralVisit,
  outcomeLabel,
} from '../lib/presentation.ts'
import type { ContextId } from '../lib/contexts.ts'
import AssistantShell from './AssistantShell.tsx'
import CataloguePage from './CataloguePage.tsx'
import ProductPage from './ProductPage.tsx'
import RetailerChrome from './RetailerChrome.tsx'
import SandboxedEvidence from './SandboxedEvidence.tsx'

const capabilities = [
  'Search catalogue',
  'Retrieve product',
  'Check availability',
  'Calculate delivery',
]

const demonstrationSlug = 'relaxed-linen-shirt'

type ShopView = 'environment' | 'catalogue' | 'product'

export default function EnvironmentStage({
  contextId,
  preview = false,
  slug,
  shopView = 'environment',
}: {
  contextId: ContextId
  preview?: boolean
  slug?: string
  shopView?: ShopView
}) {
  const research = useRunResearch()

  useEffect(() => {
    if (research.data?.sessionId) {
      rememberResearch(
        research.data.sessionId,
        research.data.evidence?.id ?? null,
        research.data.handoff?.token ?? null,
      )
    }
  }, [research.data])

  if (contextId === 'direct') {
    return (
      <DirectStage
        slug={slug}
        shopView={shopView}
        preview={preview}
      />
    )
  }

  if (contextId === 'referred') {
    return (
      <ReferredStage slug={slug} shopView={shopView} preview={preview} />
    )
  }

  if (contextId === 'delegated') {
    return <DelegatedStage preview={preview} research={research} />
  }

  if (contextId === 'mediated') {
    return <MediatedStage preview={preview} />
  }

  return (
    <CollaborativeStage slug={slug} shopView={shopView} preview={preview} />
  )
}

function DelegatedStage({
  preview,
  research,
}: {
  preview: boolean
  research: ReturnType<typeof useRunResearch>
}) {
  const noteHref = preview ? '/preview/mediated' : '/portfolio/mediated'
  const rememberedSessionId = readRememberedSession() ?? ''
  const rememberedEvidenceId = readRememberedEvidence()
  const rememberedHandoff = readRememberedHandoff()
  const restored = useSession(
    research.data || !rememberedHandoff ? '' : rememberedSessionId,
  )
  const restoredReady = Boolean(restored.data) && !restored.error
  const activity = research.data?.activity ?? (restoredReady ? restored.data?.activity : undefined)
  const evidenceReady = Boolean(
    research.data?.evidence ||
      (!research.data && rememberedEvidenceId && restoredReady),
  )
  const unmatched = Boolean(
    (research.data && !research.data.evidence) ||
      (!research.data && restoredReady && !rememberedEvidenceId),
  )

  return (
    <div className="environment environment-operator">
      <div className="operator-chrome">
        <p>Research workspace · Simulated</p>
      </div>
      <div className="operator-body">
        <section>
          <p className="operator-kicker">On behalf of a shopper</p>
          <h2>Relaxed linen shirt, size L</h2>
          <p>Budget NZ$150 delivered</p>
        </section>
        <ol className="capability-list">
          {capabilities.map((capability) => (
            <li key={capability}>
              <span>{capability}</span>
              <span>
                {activity
                  ? 'Observed'
                  : research.isPending
                    ? 'Running'
                    : 'Ready'}
              </span>
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={() =>
            research.mutate({
              query: 'relaxed linen',
              size: 'L',
              budgetNzd: 150,
            })
          }
        >
          Run retailer checks
        </button>
        {research.isPending ? (
          <p className="status">The retailer is running the checks…</p>
        ) : null}
        {research.error ? (
          <p className="status">The retailer checks could not be completed.</p>
        ) : null}
        {!research.data && rememberedSessionId && restored.isLoading ? (
          <p className="status">Loading the recorded retailer checks…</p>
        ) : null}
        {!research.data && rememberedSessionId && restored.error ? (
          <p className="status">
            The recorded retailer checks could not be opened. The continuation
            may have expired.
          </p>
        ) : null}
        {activity ? (
          <section className="operator-outcomes">
            <h3>Observed outcomes</h3>
            <ol className="activity-list">
              {activity.map((event) => (
                <li key={event.id}>
                  <strong>{outcomeLabel(event.outcome)}</strong>
                  <span>{event.summary}</span>
                  <time dateTime={event.createdAt}>
                    {formatCheckedAt(event.createdAt)}
                  </time>
                </li>
              ))}
            </ol>
            {evidenceReady ? (
              <p>
                Evidence prepared. No purchase.{' '}
                <Link to={noteHref}>Open retailer note</Link>
              </p>
            ) : unmatched ? (
              <p className="status">
                {research.data?.message ??
                  'No product matched the research request.'}
              </p>
            ) : null}
          </section>
        ) : (
          <p className="operator-idle">
            Outcomes appear only after the retailer checks run.
          </p>
        )}
      </div>
    </div>
  )
}

function DirectStage({
  slug,
  shopView,
  preview,
}: {
  slug?: string
  shopView: ShopView
  preview: boolean
}) {
  const basePath = preview ? '' : '/portfolio/direct'

  return (
    <div className="environment environment-browser">
      <div className="browser-chrome">
        <span />
        <span />
        <span />
        <p>formandfield.example</p>
      </div>
      <RetailerChrome homeHref={collectionHref(basePath)}>
        {shopView === 'product' && slug ? (
          <ProductPage slug={slug} collectionHref={collectionHref(basePath)} />
        ) : (
          <CataloguePage basePath={basePath} />
        )}
      </RetailerChrome>
    </div>
  )
}

function ReferredStage({
  slug,
  shopView,
  preview,
}: {
  slug?: string
  shopView: ShopView
  preview: boolean
}) {
  const { data, isLoading, error } = useProduct(demonstrationSlug)
  const [params] = useSearchParams()
  const referred = isReferralVisit(`?${params.toString()}`)
  const shopBase = preview ? '/preview/referred/shop' : '/portfolio/referred/shop'

  if (shopView !== 'environment') {
    return (
      <div className="environment environment-browser">
        <div className="browser-chrome">
          <span />
          <span />
          <span />
          <p>formandfield.example</p>
        </div>
        <RetailerChrome homeHref={collectionHref(shopBase, true)}>
          {shopView === 'product' && slug ? (
            <ProductPage
              slug={slug}
              collectionHref={collectionHref(shopBase, referred || true)}
            />
          ) : (
            <CataloguePage basePath={shopBase} />
          )}
        </RetailerChrome>
      </div>
    )
  }

  const visitHref = data
    ? productHref(shopBase, data.product.slug, true)
    : productHref(shopBase, demonstrationSlug, true)

  return (
    <AssistantShell>
      <p className="bubble bubble-user">
        I’m looking for a relaxed linen shirt for warm weather.
      </p>
      <p className="bubble bubble-assistant">
        I found an option from Form & Field that suits your request.
      </p>
      {isLoading ? <p className="status">Loading the retailer product…</p> : null}
      {error || (!isLoading && !data) ? (
        <p className="status">The retailer product could not be loaded.</p>
      ) : null}
      {data ? (
        <article className="recommend-card">
          <div
            className="recommend-swatch"
            style={{ ['--cloth' as string]: data.product.cloth }}
            aria-hidden="true"
          />
          <div>
            <p className="eyebrow">Form & Field</p>
            <h2>{data.product.name}</h2>
            <p>
              {data.product.colour} · {formatNzd(data.product.priceNzd)}
            </p>
            <p>
              <Link to={visitHref}>Visit retailer</Link>
            </p>
          </div>
        </article>
      ) : null}
    </AssistantShell>
  )
}

function MediatedStage({ preview }: { preview: boolean }) {
  const evidenceId = readRememberedEvidence() ?? ''
  const handoff = readRememberedHandoff()
  const { data, isLoading, error } = useEvidenceHtml(evidenceId)
  const continueHref = preview
    ? '/preview/collaborative'
    : '/portfolio/collaborative'
  const productLink = preview
    ? '/preview/collaborative'
    : '/portfolio/collaborative'
  const researchHref = preview ? '/preview/delegated' : '/portfolio/delegated'

  return (
    <AssistantShell>
      <p className="bubble bubble-assistant">
        {data && !error
          ? 'Form & Field sent its research note. This is the shop’s record of checks, not a simple recommendation.'
          : 'A Form & Field research note can appear here after the shop completes the checks.'}
      </p>
      {!evidenceId || !handoff ? (
        <p className="status">
          No retailer research note is available yet.{' '}
          <Link to={researchHref}>Run the retailer checks</Link>
        </p>
      ) : null}
      {evidenceId && handoff && isLoading ? (
        <p className="status">Loading the retailer research note…</p>
      ) : null}
      {evidenceId && handoff && (error || (!isLoading && !data)) ? (
        <p className="status">
          The retailer research note could not be opened. The continuation may
          have expired.
        </p>
      ) : null}
      {data && !error ? (
        <>
          <SandboxedEvidence html={data} />
          <p>
            <Link to={continueHref}>Continue on the site</Link>
            {' · '}
            <Link to={productLink}>View the product</Link>
          </p>
        </>
      ) : null}
    </AssistantShell>
  )
}

function CollaborativeStage({
  slug,
  shopView,
  preview,
}: {
  slug?: string
  shopView: ShopView
  preview: boolean
}) {
  const sessionId = readRememberedSession() ?? ''
  const handoff = readRememberedHandoff()
  const session = useSession(handoff ? sessionId : '')
  const [shopPrimary, setShopPrimary] = useState(false)
  const basePath = preview ? '/preview/collaborative' : '/portfolio/collaborative'
  const sessionReady = Boolean(session.data) && !session.error
  const productSlug =
    slug ?? (sessionReady ? session.data?.product?.slug : undefined) ?? demonstrationSlug
  const hasSession = sessionReady

  const prepared = (
    <aside
      className={
        hasSession && !shopPrimary
          ? 'prepared-slot prepared-slot-prominent'
          : 'prepared-slot'
      }
    >
      <p className="eyebrow">Prepared research</p>
      {!sessionId || !handoff ? (
        <p>
          No prepared research is attached to this visit. The ordinary product
          controls remain available.
        </p>
      ) : null}
      {sessionId && handoff && session.isLoading ? (
        <p>Loading prepared research…</p>
      ) : null}
      {sessionId &&
      handoff &&
      (session.error || (!session.isLoading && !session.data)) ? (
        <p>
          Prepared research could not be opened. The continuation may have
          expired. The ordinary product controls remain available.
        </p>
      ) : null}
      {sessionReady && session.data ? (
        <>
          <p>
            These notes come from work this shop actually recorded. Current
            stock should be checked again before any later decision.
          </p>
          {session.data.session.requestedSize ? (
            <p>Requested size {session.data.session.requestedSize}.</p>
          ) : null}
          <ul className="prepared-summary">
            {session.data.activity
              .filter((event) =>
                ['availability', 'delivery', 'evidence'].includes(event.kind),
              )
              .map((event) => (
                <li key={event.id}>{event.summary}</li>
              ))}
          </ul>
          <details>
            <summary>Recorded activity</summary>
            <ol className="activity-list">
              {session.data.activity.map((event) => (
                <li key={event.id}>
                  <strong>{outcomeLabel(event.outcome)}</strong>
                  <span>{event.summary}</span>
                  <time dateTime={event.createdAt}>
                    {formatCheckedAt(event.createdAt)}
                  </time>
                </li>
              ))}
            </ol>
          </details>
        </>
      ) : null}
    </aside>
  )

  return (
    <div className="environment environment-return">
      <RetailerChrome homeHref={collectionHref(`${basePath}/collection`)}>
        {shopView === 'catalogue' ? (
          <CataloguePage basePath={basePath} />
        ) : (
          <>
            {hasSession && !shopPrimary ? prepared : null}
            <ProductPage
              slug={productSlug}
              collectionHref={collectionHref(`${basePath}/collection`)}
              onShopInteract={() => setShopPrimary(true)}
              prepared={hasSession && shopPrimary ? prepared : !hasSession ? prepared : null}
            />
          </>
        )}
      </RetailerChrome>
    </div>
  )
}
