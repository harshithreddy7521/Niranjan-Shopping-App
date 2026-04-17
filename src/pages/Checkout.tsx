import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import { formatInr, orderLineText, productPricing, whatsappOrderUrl } from '../lib/format'
import { addDirectOrder, setLastPhoneForHistory } from '../lib/orderStorage'
import type { OrderChannel } from '../types'

export function Checkout() {
  const { lines, subtotal, clear } = useCart()
  const { getById } = useProducts()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [pincode, setPincode] = useState('')
  const [note, setNote] = useState('')
  const [orderChannel, setOrderChannel] = useState<OrderChannel>('direct')
  const [submitted, setSubmitted] = useState(false)
  const [completedChannel, setCompletedChannel] = useState<OrderChannel | null>(null)
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null)

  const buildMessage = () => {
    const items = lines
      .map((l) => {
        const p = getById(l.productId)
        if (!p) return null
        return orderLineText(p, l.qty)
      })
      .filter(Boolean)
      .join('\n')
    return [
      'New order — Subhanvaya Elegance',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Address: ${address}`,
      `Pincode: ${pincode}`,
      '',
      'Items:',
      items,
      '',
      `Subtotal: ${formatInr(subtotal)}`,
      note ? `Note: ${note}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  }

  const handleWhatsApp = () => {
    setCompletedChannel('whatsapp')
    setSubmitted(true)
    const url = whatsappOrderUrl(buildMessage())
    window.open(url, '_blank', 'noopener,noreferrer')
    clear()
  }

  const handleDirect = () => {
    const snapLines = lines
      .map((l) => {
        const p = getById(l.productId)
        if (!p) return null
        return {
          productId: p.id,
          name: p.name,
          qty: l.qty,
          unitPrice: p.price,
        }
      })
      .filter((x): x is NonNullable<typeof x> => x != null)

    if (snapLines.length === 0) return

    const order = addDirectOrder({
      channel: 'direct',
      customer: {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        pincode: pincode.trim(),
        note: note.trim() || undefined,
      },
      lines: snapLines,
      subtotal,
    })

    setLastPhoneForHistory(phone)
    setPlacedOrderId(order.id)
    setCompletedChannel('direct')
    setSubmitted(true)
    clear()
  }

  const handlePlaceOrder = () => {
    if (orderChannel === 'whatsapp') handleWhatsApp()
    else handleDirect()
  }

  if (lines.length === 0 && !submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center md:px-6">
        <p className="text-stone-600">Your cart is empty.</p>
        <Link className="mt-4 inline-block font-medium text-[var(--color-brand-burgundy)] underline" to="/shop">
          Go to shop
        </Link>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center md:px-6">
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-brand-ink)]">
          Thank you
        </h1>
        {completedChannel === 'whatsapp' && (
          <p className="mt-4 text-stone-600">
            Your order summary should open in WhatsApp. If nothing opened, contact us from the enquiry page.
          </p>
        )}
        {completedChannel === 'direct' && (
          <>
            <p className="mt-4 text-stone-600">
              Your order has been received. We will process it shortly — you can track status under{' '}
              <strong>My orders</strong> using the same phone number.
            </p>
            {placedOrderId && (
              <p className="mt-3 font-mono text-sm text-stone-500">
                Reference: {placedOrderId.slice(0, 8)}…
              </p>
            )}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/orders"
                className="inline-flex rounded-full bg-[var(--color-brand-ink)] px-8 py-3 text-sm font-semibold text-white hover:bg-[var(--color-brand-burgundy)]"
              >
                View my orders
              </Link>
              <Link
                to="/shop"
                className="inline-flex rounded-full border border-stone-400 px-8 py-3 text-sm font-semibold text-[var(--color-brand-ink)] hover:bg-stone-50"
              >
                Back to shop
              </Link>
            </div>
          </>
        )}
        {completedChannel === 'whatsapp' && (
          <Link
            to="/shop"
            className="mt-8 inline-block rounded-full border border-stone-400 px-8 py-3 text-sm font-semibold text-[var(--color-brand-ink)] hover:bg-stone-50"
          >
            Back to shop
          </Link>
        )}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-brand-ink)]">
        Checkout
      </h1>
      <p className="mt-2 text-stone-600">
        Choose how to submit your order. <strong>Direct</strong> (default) saves the order here so you can track it;
        <strong> WhatsApp</strong> opens a chat with your details instead.
      </p>

      <fieldset className="mt-8 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <legend className="px-1 text-sm font-semibold text-stone-700">How to place this order</legend>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:gap-6">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-stone-200 p-3 has-[:checked]:border-[var(--color-brand-gold)] has-[:checked]:bg-[#faf8f5]">
            <input
              type="radio"
              name="orderChannel"
              checked={orderChannel === 'direct'}
              onChange={() => setOrderChannel('direct')}
              className="mt-1"
            />
            <span>
              <span className="font-semibold text-[var(--color-brand-ink)]">Place order directly</span>
              <span className="mt-1 block text-sm text-stone-600">
                Order is saved on this site — track status under My orders. Recommended for shop admins testing the
                flow.
              </span>
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-stone-200 p-3 has-[:checked]:border-[var(--color-brand-gold)] has-[:checked]:bg-[#faf8f5]">
            <input
              type="radio"
              name="orderChannel"
              checked={orderChannel === 'whatsapp'}
              onChange={() => setOrderChannel('whatsapp')}
              className="mt-1"
            />
            <span>
              <span className="font-semibold text-[var(--color-brand-ink)]">Order via WhatsApp</span>
              <span className="mt-1 block text-sm text-stone-600">
                Opens WhatsApp with your cart and details — not stored as a trackable order here.
              </span>
            </span>
          </label>
        </div>
      </fieldset>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-stone-700">Full name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
              required
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-stone-700">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-stone-700">Phone (WhatsApp)</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
              required
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-stone-700">Shipping address</span>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={3}
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-stone-700">Pincode</span>
            <input
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-stone-700">Order note (optional)</span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
              placeholder="Sizing, gift wrap, or delivery preferences"
            />
          </label>
        </div>

        <div className="h-fit rounded-2xl border border-stone-200 bg-[#f7f2ea] p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-stone-500">Order summary</p>
          <ul className="mt-4 space-y-3 text-sm">
            {lines.map((line) => {
              const p = getById(line.productId)
              if (!p) return null
              const pr = productPricing(p)
              return (
                <li key={line.productId} className="flex flex-col gap-1 border-b border-stone-200/80 pb-3 last:border-0 last:pb-0">
                  <div className="flex justify-between gap-4">
                    <span>
                      {p.name} × {line.qty}
                    </span>
                    <span className="shrink-0 font-medium">{formatInr(p.price * line.qty)}</span>
                  </div>
                  {pr && (
                    <p className="text-xs text-stone-500">
                      MRP {formatInr(pr.originalPrice * line.qty)} · {pr.percentOff}% off
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="mt-6 flex justify-between border-t border-stone-300 pt-4 text-lg font-semibold">
            <span>Subtotal</span>
            <span>{formatInr(subtotal)}</span>
          </div>
          <button
            type="button"
            disabled={!name.trim() || !phone.trim()}
            onClick={handlePlaceOrder}
            className="mt-6 w-full rounded-full bg-[var(--color-brand-ink)] py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 hover:bg-[var(--color-brand-burgundy)]"
          >
            {orderChannel === 'direct' ? 'Place order directly' : 'Open order in WhatsApp'}
          </button>
          {orderChannel === 'whatsapp' && (
            <p className="mt-3 text-xs text-stone-500">
              Configure your business WhatsApp number in <code className="rounded bg-stone-200 px-1">.env</code> as{' '}
              <code className="rounded bg-stone-200 px-1">VITE_WHATSAPP_NUMBER</code>.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
