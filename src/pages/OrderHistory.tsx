import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  getLastPhoneForHistory,
  getOrdersByPhone,
  setLastPhoneForHistory,
} from '../lib/orderStorage'
import { orderStatusLabel } from '../data/orderStatuses'
import { formatInr } from '../lib/format'

export function OrderHistory() {
  const [phone, setPhone] = useState(() => getLastPhoneForHistory())
  const [lookup, setLookup] = useState(() => getLastPhoneForHistory())

  const orders = useMemo(() => getOrdersByPhone(lookup), [lookup])

  const handleView = (e: React.FormEvent) => {
    e.preventDefault()
    setLastPhoneForHistory(phone)
    setLookup(phone)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6">
      <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-brand-ink)]">
        My orders
      </h1>
      <p className="mt-2 text-stone-600">
        Enter the phone number you used at checkout to see direct orders and their status. (Orders are
        stored in this browser — same device as where you placed the order.)
      </p>

      <form onSubmit={handleView} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="block flex-1">
          <span className="text-sm font-medium text-stone-700">Phone number</span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
            placeholder="10-digit mobile"
            inputMode="tel"
            autoComplete="tel"
          />
        </label>
        <button
          type="submit"
          className="rounded-full bg-[var(--color-brand-ink)] px-8 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-brand-burgundy)]"
        >
          View orders
        </button>
      </form>

      {lookup && !orders.length && (
        <p className="mt-10 text-center text-stone-500">
          No direct orders found for this number. Use <strong>Place order directly</strong> at checkout, or
          check the number you entered.
        </p>
      )}

      <div className="mt-10 space-y-6">
        {orders.map((o) => (
          <article
            key={o.id}
            className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-stone-500">Order #{o.id.slice(0, 8)}</p>
                <p className="mt-1 text-sm text-stone-600">
                  {new Date(o.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                </p>
              </div>
              <span className="rounded-full bg-[#f0e6d8] px-3 py-1 text-sm font-semibold text-[var(--color-brand-burgundy)]">
                {orderStatusLabel(o.status)}
              </span>
            </div>
            <ul className="mt-4 space-y-2 border-t border-stone-100 pt-4 text-sm">
              {o.lines.map((line) => (
                <li key={`${o.id}-${line.productId}`} className="flex justify-between gap-4">
                  <span>
                    {line.name} × {line.qty}
                  </span>
                  <span>{formatInr(line.unitPrice * line.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex justify-between border-t border-stone-100 pt-4 font-semibold">
              <span>Total</span>
              <span>{formatInr(o.subtotal)}</span>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-stone-500">
        <Link className="font-medium text-[var(--color-brand-burgundy)] underline" to="/shop">
          Continue shopping
        </Link>
      </p>
    </div>
  )
}
