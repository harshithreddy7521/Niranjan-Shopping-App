import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { whatsappOrderUrl } from '../lib/format'

export function Contact() {
  const [params] = useSearchParams()
  const productHint = params.get('product') ?? ''
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState(
    productHint ? `I would like to enquire about: ${productHint}\n\n` : '',
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const body = [
      'Enquiry — Subhanvaya Elegance',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      '',
      message,
    ].join('\n')
    window.open(whatsappOrderUrl(body), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-brand-ink)] md:text-4xl">
        Enquire
      </h1>
      <p className="mt-3 max-w-2xl text-stone-600">
        Ask about a specific piece, availability, or styling. Submitting opens WhatsApp with your message
        pre-filled — you can edit before sending.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <label className="block">
            <span className="text-sm font-medium text-stone-700">Your name</span>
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
            <span className="text-sm font-medium text-stone-700">Phone</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-stone-700">Message</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
              required
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-[var(--color-brand-ink)] py-3 text-sm font-semibold text-white hover:bg-[var(--color-brand-burgundy)]"
          >
            Send via WhatsApp
          </button>
        </form>

        <div className="space-y-6">
          <div className="rounded-2xl border border-stone-200 bg-[#f7f2ea] p-6">
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--color-brand-ink)]">
              Why WhatsApp?
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              Many jewellery brands (including large retailers) use WhatsApp for orders and enquiries. It
              keeps the conversation in one place and lets you share photos easily.
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--color-brand-ink)]">
              Daily new products
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              Store owners: sign in at <code className="rounded bg-stone-200 px-1">/admin</code> to add or edit pieces.
              Your catalog is saved in this browser — export a backup JSON file from there before clearing
              site data.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
