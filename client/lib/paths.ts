export function productHref(
  base: string,
  slug: string,
  referred = false,
) {
  const path = `${base.replace(/\/$/, '')}/products/${slug}`
  return referred ? `${path}?utm_source=chatgpt.com` : path
}

export function collectionHref(base: string, referred = false) {
  const path = base.replace(/\/$/, '') || '/shop'
  return referred ? `${path}?utm_source=chatgpt.com` : path
}
