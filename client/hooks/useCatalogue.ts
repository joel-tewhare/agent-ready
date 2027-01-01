import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  checkAvailability,
  getEvidence,
  getProduct,
  getProducts,
  getSession,
  runResearch,
} from '../apis/catalogue.ts'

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
  return useQuery({
    queryKey: ['evidence', id],
    queryFn: () => getEvidence(id),
    enabled: Boolean(id),
    retry: false,
  })
}

export function useSession(id: string) {
  return useQuery({
    queryKey: ['session', id],
    queryFn: () => getSession(id),
    enabled: Boolean(id),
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
