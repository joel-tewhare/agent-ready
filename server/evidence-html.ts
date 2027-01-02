import type { AvailabilityResult, EvidenceRecord, Product } from '../models/catalogue.ts'

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function formatNzd(value: number) {
  return `NZ$${value}`
}

function formatCheckedAt(value: string) {
  return new Date(value).toLocaleString('en-NZ', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export function renderEvidenceHtml(input: {
  evidence: EvidenceRecord
  product: Product
  currentAvailability: AvailabilityResult | null
}) {
  const { evidence, product, currentAvailability } = input
  const sizeText =
    evidence.sizeOutcome === 'unknown'
      ? `Size ${evidence.requestedSize} could not be confirmed`
      : evidence.sizeOutcome === 'matched'
        ? `Size ${evidence.requestedSize} was available`
        : `Size ${evidence.requestedSize} was not available`
  const budgetText =
    evidence.budgetOutcome === 'matched'
      ? `Within ${formatNzd(evidence.budgetNzd)}`
      : evidence.budgetOutcome === 'unmatched'
        ? `Over ${formatNzd(evidence.budgetNzd)}`
        : `Could not compare with ${formatNzd(evidence.budgetNzd)}`
  const currentText = currentAvailability
    ? currentAvailability.outcome === 'unknown'
      ? ` Current size ${evidence.requestedSize} could not be confirmed.`
      : ` Current size ${evidence.requestedSize} is ${
          currentAvailability.available ? 'available' : 'not available'
        }.`
    : ''

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="referrer" content="no-referrer" />
    <title>Form & Field research note</title>
    <style>
      :root { color: #221d18; background: #faf6ef; font-family: "Avenir Next", "Segoe UI", sans-serif; }
      body { margin: 0; padding: 1.2rem; }
      article { max-width: 36rem; }
      h1 { font-family: "Iowan Old Style", Palatino, serif; font-weight: 500; font-size: 1.8rem; line-height: 1.2; margin: 0.2rem 0 0.6rem; }
      .eyebrow { letter-spacing: 0.04em; text-transform: uppercase; font-size: 0.78rem; color: #6a6158; }
      .cloth { height: 88px; background: ${escapeHtml(product.cloth)}; margin: 0.8rem 0; }
      dl { display: grid; gap: 0.7rem; }
      dt { color: #6a6158; font-size: 0.9rem; }
      dd { margin: 0; }
      button { font: inherit; margin-right: 0.6rem; }
    </style>
  </head>
  <body>
    <article>
      <p class="eyebrow">Form & Field research note</p>
      <h1>${escapeHtml(product.name)}</h1>
      <p>Prepared for someone reviewing this piece away from the shop. This note records what was checked. It is not a purchase.</p>
      <div class="cloth" aria-hidden="true"></div>
      <dl>
        <div><dt>Colour</dt><dd>${escapeHtml(product.colour)}</dd></div>
        <div><dt>Material and fit</dt><dd>${escapeHtml(product.material)}, ${escapeHtml(product.fit)}</dd></div>
        <div><dt>Requested size</dt><dd>${escapeHtml(sizeText)}</dd></div>
        <div><dt>Price and delivery</dt><dd>${formatNzd(evidence.totalNzd - evidence.deliveryNzd)} + ${formatNzd(evidence.deliveryNzd)} delivery = ${formatNzd(evidence.totalNzd)}</dd></div>
        <div><dt>Budget</dt><dd>${escapeHtml(budgetText)}</dd></div>
        <div><dt>Checked</dt><dd>${escapeHtml(formatCheckedAt(evidence.checkedAt))}</dd></div>
      </dl>
      <p>Availability may change after this check.${escapeHtml(currentText)}</p>
      <p>Research is ${evidence.researchComplete ? 'complete' : 'incomplete'}. No cart change, order, or payment has been made.</p>
    </article>
  </body>
</html>`
}
