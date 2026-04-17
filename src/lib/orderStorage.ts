import type { Order, OrderStatus } from '../types'

const ORDERS_KEY = 'subhanvaya_elegance_orders_v1'
const LAST_PHONE_KEY = 'subhanvaya_elegance_last_phone_v1'

function safeParse(raw: string | null): Order[] | null {
  if (!raw) return null
  try {
    const data = JSON.parse(raw) as unknown
    if (!Array.isArray(data)) return null
    return data as Order[]
  } catch {
    return null
  }
}

export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, '')
}

export function loadOrders(): Order[] {
  const stored = safeParse(localStorage.getItem(ORDERS_KEY))
  return stored ?? []
}

export function saveOrders(orders: Order[]): void {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
}

function newOrderId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `ord-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function addDirectOrder(order: Omit<Order, 'id' | 'createdAt' | 'status'>): Order {
  const o: Order = {
    ...order,
    id: newOrderId(),
    createdAt: new Date().toISOString(),
    status: 'ordered',
  }
  const all = loadOrders()
  saveOrders([o, ...all])
  return o
}

export function updateOrderStatus(orderId: string, status: OrderStatus): void {
  const all = loadOrders()
  const i = all.findIndex((o) => o.id === orderId)
  if (i === -1) return
  const next = [...all]
  next[i] = { ...next[i], status }
  saveOrders(next)
}

export function getOrdersByPhone(phone: string): Order[] {
  const n = normalizePhone(phone)
  if (!n) return []
  return loadOrders().filter(
    (o) => o.channel === 'direct' && normalizePhone(o.customer.phone) === n,
  )
}

export function setLastPhoneForHistory(phone: string): void {
  const n = normalizePhone(phone)
  if (n) localStorage.setItem(LAST_PHONE_KEY, n)
}

export function getLastPhoneForHistory(): string {
  return localStorage.getItem(LAST_PHONE_KEY) ?? ''
}
