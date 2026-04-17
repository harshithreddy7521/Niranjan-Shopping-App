import { useCallback, useMemo, useState } from 'react'
import type { Order, OrderStatus } from '../types'
import { loadOrders, updateOrderStatus } from '../lib/orderStorage'
import { ORDER_STATUS_OPTIONS } from '../data/orderStatuses'
import { formatInr } from '../lib/format'

export function AdminOrdersPanel() {
  const [orders, setOrders] = useState<Order[]>(() => loadOrders())

  const refresh = useCallback(() => {
    setOrders(loadOrders())
  }, [])

  const directOnly = useMemo(() => {
    return orders
      .filter((o) => o.channel === 'direct')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }, [orders])

  const onStatusChange = (orderId: string, status: OrderStatus) => {
    updateOrderStatus(orderId, status)
    refresh()
  }

  if (directOnly.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-600">
        <p>No direct orders yet.</p>
        <p className="mt-2 text-sm">
          When customers choose <strong>Place order directly</strong> at checkout, orders appear here — update
          status as you process them.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {directOnly.map((o) => (
        <article
          key={o.id}
          className="rounded-2xl border border-stone-200 bg-[#faf8f5] p-5 shadow-sm"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-mono text-xs text-stone-500">#{o.id.slice(0, 8)}…</p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-lg text-[var(--color-brand-ink)]">
                {o.customer.name}
              </p>
              <p className="text-sm text-stone-600">
                {o.customer.phone}
                {o.customer.email ? ` · ${o.customer.email}` : ''}
              </p>
              <p className="mt-2 text-sm text-stone-700">
                {o.customer.address}
                {o.customer.pincode ? ` — ${o.customer.pincode}` : ''}
              </p>
              {o.customer.note && (
                <p className="mt-2 text-sm text-stone-600">
                  <span className="font-medium">Note:</span> {o.customer.note}
                </p>
              )}
              <p className="mt-2 text-xs text-stone-500">
                {new Date(o.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:items-end">
              <label className="flex flex-col gap-1 text-sm">
                <span className="text-stone-500">Status</span>
                <select
                  value={o.status}
                  onChange={(e) => onStatusChange(o.id, e.target.value as OrderStatus)}
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-medium"
                  aria-label={`Status for order ${o.id.slice(0, 8)}`}
                >
                  {ORDER_STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
          <ul className="mt-4 space-y-2 border-t border-stone-200 pt-4 text-sm">
            {o.lines.map((line) => (
              <li key={`${o.id}-${line.productId}`} className="flex justify-between gap-4">
                <span>
                  {line.name} × {line.qty}
                </span>
                <span>{formatInr(line.unitPrice * line.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex justify-between border-t border-stone-200 pt-3 font-semibold">
            <span>Subtotal</span>
            <span>{formatInr(o.subtotal)}</span>
          </div>
        </article>
      ))}
    </div>
  )
}
