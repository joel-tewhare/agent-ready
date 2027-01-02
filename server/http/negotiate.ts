const supported = ['application/json', 'text/html'] as const

type Supported = (typeof supported)[number]

type AcceptRange = {
  type: string
  subtype: string
  q: number
  order: number
}

function parseAccept(header: string): AcceptRange[] {
  return header
    .split(',')
    .map((part, order) => {
      const [media, ...params] = part.trim().toLowerCase().split(';')
      const [type, subtype] = (media ?? '').trim().split('/')
      if (!type || !subtype) return null
      const quality = params
        .map((param) => param.trim())
        .find((param) => param.startsWith('q='))
      const q = quality ? Number(quality.slice(2)) : 1
      if (!Number.isFinite(q) || q < 0 || q > 1) return null
      return { type, subtype, q, order }
    })
    .filter((range): range is AcceptRange => Boolean(range))
}

function matchQuality(ranges: AcceptRange[], media: Supported) {
  const [type, subtype] = media.split('/')
  let best: { q: number; specificity: number; order: number } | null = null
  for (const range of ranges) {
    const exact = range.type === type && range.subtype === subtype
    const typeWildcard = range.type === type && range.subtype === '*'
    const any = range.type === '*' && range.subtype === '*'
    if (!exact && !typeWildcard && !any) continue
    const specificity = exact ? 2 : typeWildcard ? 1 : 0
    if (
      !best ||
      specificity > best.specificity ||
      (specificity === best.specificity && range.order < best.order)
    ) {
      best = { q: range.q, specificity, order: range.order }
    }
  }
  return best
}

export function negotiateEvidence(acceptHeader: string | undefined) {
  if (!acceptHeader || !acceptHeader.trim()) return 'json' as const

  const ranges = parseAccept(acceptHeader)
  let chosen: {
    representation: 'json' | 'html'
    q: number
    specificity: number
    order: number
  } | null = null

  for (const media of supported) {
    const match = matchQuality(ranges, media)
    if (!match || match.q === 0) continue
    const representation = media === 'text/html' ? 'html' : 'json'
    if (
      !chosen ||
      match.q > chosen.q ||
      (match.q === chosen.q && match.specificity > chosen.specificity) ||
      (match.q === chosen.q &&
        match.specificity === chosen.specificity &&
        match.order < chosen.order)
    ) {
      chosen = { representation, ...match }
    }
  }

  return chosen?.representation ?? null
}
