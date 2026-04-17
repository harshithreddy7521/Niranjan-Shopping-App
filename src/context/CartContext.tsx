/* eslint-disable react-refresh/only-export-components -- context + hook pattern */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { CartLine } from '../types'
import { useProducts } from './ProductContext'

const CART_KEY = 'subhanvaya_elegance_cart_v1'

function loadCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return []
    const data = JSON.parse(raw) as unknown
    if (!Array.isArray(data)) return []
    return data as CartLine[]
  } catch {
    return []
  }
}

function saveCart(lines: CartLine[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(lines))
}

type CartContextValue = {
  lines: CartLine[]
  add: (productId: string, qty?: number) => void
  setQty: (productId: string, qty: number) => void
  remove: (productId: string) => void
  clear: () => void
  totalQty: number
  subtotal: number
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const { getById } = useProducts()
  const [lines, setLines] = useState<CartLine[]>(() => loadCart())

  const add = useCallback((productId: string, qty = 1) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.productId === productId)
      let next: CartLine[]
      if (i === -1) next = [...prev, { productId, qty }]
      else {
        next = [...prev]
        next[i] = { productId, qty: next[i].qty + qty }
      }
      saveCart(next)
      return next
    })
  }, [])

  const setQty = useCallback((productId: string, qty: number) => {
    setLines((prev) => {
      if (qty < 1) {
        const next = prev.filter((l) => l.productId !== productId)
        saveCart(next)
        return next
      }
      const next = prev.map((l) =>
        l.productId === productId ? { ...l, qty } : l,
      )
      saveCart(next)
      return next
    })
  }, [])

  const remove = useCallback((productId: string) => {
    setLines((prev) => {
      const next = prev.filter((l) => l.productId !== productId)
      saveCart(next)
      return next
    })
  }, [])

  const clear = useCallback(() => {
    saveCart([])
    setLines([])
  }, [])

  const totalQty = useMemo(
    () => lines.reduce((s, l) => s + l.qty, 0),
    [lines],
  )

  const subtotal = useMemo(() => {
    return lines.reduce((sum, line) => {
      const p = getById(line.productId)
      if (!p) return sum
      return sum + p.price * line.qty
    }, 0)
  }, [lines, getById])

  const value = useMemo(
    () => ({
      lines,
      add,
      setQty,
      remove,
      clear,
      totalQty,
      subtotal,
    }),
    [lines, add, setQty, remove, clear, totalQty, subtotal],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
