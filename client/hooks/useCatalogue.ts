import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  checkAvailability,
  getEvidence,
  getEvidenceHtml,
  getProduct,
  getProducts,
  getSession,
  runResearch,
} from '../apis/catalogue.ts'
import { readRememberedHandoff } from '../lib/journey.ts'

export function useProducts() {
  return useQuery({ queryKey: ['products'], queryFn: getProducts })
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: () => getProduct(slug),
    enabled: Boolean(slug),
  })
}

export function useEvidence(id: string) {
  const handoff = readRememberedHandoff()
  return useQuery({
    queryKey: ['evidence', id, handoff],
    queryFn: () => getEvidence(id, handoff),
    enabled: Boolean(id && handoff),
    retry: false,
  })
}

export function useEvidenceHtml(id: string) {
  const handoff = readRememberedHandoff()
  return useQuery({
    queryKey: ['evidence-html', id, handoff],
    queryFn: () => getEvidenceHtml(id, handoff),
    enabled: Boolean(id && handoff),
    retry: false,
  })
}

export function useSession(id: string) {
  const handoff = readRememberedHandoff()
  return useQuery({
    queryKey: ['session', id, handoff],
    queryFn: () => getSession(id, handoff),
    enabled: Boolean(id && handoff),
    retry: false,
  })
}

export function useRunResearch() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: runResearch,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })
}

export function useCheckAvailability() {
  return useMutation({
    mutationFn: ({ productId, size }: { productId: string; size: string }) =>
      checkAvailability(productId, size),
  })
}
