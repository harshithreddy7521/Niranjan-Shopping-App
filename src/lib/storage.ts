import type { Product } from '../types'
import { SEED_PRODUCTS } from '../data/seedProducts'

const KEY = 'subhanvaya_elegance_products_v1'

function safeParse(raw: string | null): Product[] | null {
  if (!raw) return null
  try {
    const data = JSON.parse(raw) as unknown
    if (!Array.isArray(data)) return null
    return data as Product[]
  } catch {
    return null
  }
}

export function loadProducts(): Product[] {
  const stored = safeParse(localStorage.getItem(KEY))
  if (stored && stored.length > 0) return stored
  return [...SEED_PRODUCTS]
}

export function saveProducts(products: Product[]): void {
  localStorage.setItem(KEY, JSON.stringify(products))
}

export function resetProductsToSeed(): void {
  localStorage.removeItem(KEY)
}
