import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  rememberGuidedPath,
  restoredExperiencePath,
} from './journey.ts'

const store = new Map<string, string>()

beforeEach(() => {
  store.clear()
  vi.stubGlobal('sessionStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value)
    },
    removeItem: (key: string) => {
      store.delete(key)
    },
    clear: () => {
      store.clear()
    },
  })
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('notes return path', () => {
  it('falls back to Direct when no guided context was remembered', () => {
    expect(restoredExperiencePath()).toBe('/portfolio/direct')
  })

  it('restores the previously explored guided path, including query state', () => {
    rememberGuidedPath(
      '/portfolio/referred/shop/products/relaxed-linen-shirt?utm_source=chatgpt.com',
    )
    expect(restoredExperiencePath()).toBe(
      '/portfolio/referred/shop/products/relaxed-linen-shirt?utm_source=chatgpt.com',
    )
  })

  it('does not restore notes, shopper, or unknown paths', () => {
    rememberGuidedPath('/portfolio/notes')
    expect(restoredExperiencePath()).toBe('/portfolio/direct')

    rememberGuidedPath('/shop')
    expect(restoredExperiencePath()).toBe('/portfolio/direct')
  })
})
