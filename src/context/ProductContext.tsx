/* eslint-disable react-refresh/only-export-components -- context + hook pattern */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Product } from '../types'
import { loadProducts, saveProducts } from '../lib/storage'

type ProductContextValue = {
  products: Product[]
  setProducts: (next: Product[] | ((prev: Product[]) => Product[])) => void
  getById: (id: string) => Product | undefined
  byCategory: (categoryId: string) => Product[]
  featured: Product[]
  refresh: () => void
}

const ProductContext = createContext<ProductContextValue | null>(null)

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProductsState] = useState<Product[]>(() => loadProducts())

  const setProducts = useCallback(
    (next: Product[] | ((prev: Product[]) => Product[])) => {
      setProductsState((prev) => {
        const resolved = typeof next === 'function' ? next(prev) : next
        saveProducts(resolved)
        return resolved
      })
    },
    [],
  )

  const refresh = useCallback(() => {
    setProductsState(loadProducts())
  }, [])

  const value = useMemo<ProductContextValue>(() => {
    return {
      products,
      setProducts,
      getById: (id) => products.find((p) => p.id === id),
      byCategory: (categoryId) => products.filter((p) => p.categoryId === categoryId),
      featured: products.filter((p) => p.featured && p.inStock).slice(0, 8),
      refresh,
    }
  }, [products, setProducts, refresh])

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
}

export function useProducts() {
  const ctx = useContext(ProductContext)
  if (!ctx) throw new Error('useProducts must be used within ProductProvider')
  return ctx
}
