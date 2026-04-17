import { Link } from 'react-router-dom'
import { CATEGORIES } from '../data/categories'
import { ProductCard } from '../components/ProductCard'
import { useProducts } from '../context/ProductContext'

export function Home() {
  const { featured, products } = useProducts()

  return (
    <div>
      <section className="relative overflow-hidden border-b border-stone-200 bg-gradient-to-br from-[#faf7f2] via-[#f5ede3] to-[#ebe8e0]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center md:px-6 md:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-brand-gold)]">
              Subhanvaya Elegance
            </p>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-brand-ink)] md:text-5xl lg:text-6xl">
              Antique jewellery, <span className="text-[var(--color-brand-burgundy)]">crafted</span> for
              today
            </h1>
            <p className="mt-6 max-w-lg text-lg text-stone-600">
              Shop earrings, rings, chokers, necklaces, and more — styled like a modern boutique with
              the warmth of heritage pieces.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex rounded-full bg-[var(--color-brand-ink)] px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-stone-400/30 transition hover:bg-[var(--color-brand-burgundy)]"
              >
                Shop all
              </Link>
              <Link
                to="/contact"
                className="inline-flex rounded-full border border-stone-400 bg-white/80 px-8 py-3 text-sm font-semibold text-[var(--color-brand-ink)] hover:bg-white"
              >
                Enquire
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-stone-200 shadow-2xl shadow-stone-400/20">
              <img
                src="https://images.unsplash.com/photo-1515562140497-674bbd884c6c?w=900&q=80"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 max-w-xs rounded-2xl border border-stone-200 bg-white/95 p-4 shadow-lg backdrop-blur md:-left-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">New arrivals</p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-lg text-[var(--color-brand-ink)]">
                Fresh pieces added from the studio — browse by category.
              </p>
              <Link to="/shop" className="mt-2 inline-block text-sm font-medium text-[var(--color-brand-burgundy)] hover:underline">
                Explore categories →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-stone-100 bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-8 px-4 text-center md:gap-16 md:px-6">
          {[
            ['Handpicked', 'Curated antique & heritage-inspired designs'],
            ['Secure checkout', 'Order summary via WhatsApp or email'],
            ['Enquiries welcome', 'Ask about sizing, sets, or custom pairings'],
          ].map(([title, sub]) => (
            <div key={title} className="max-w-xs">
              <p className="font-[family-name:var(--font-display)] text-xl text-[var(--color-brand-ink)]">
                {title}
              </p>
              <p className="mt-1 text-sm text-stone-600">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-brand-ink)]">
              Shop by category
            </h2>
            <p className="mt-2 text-stone-600">Pick a category — same flow as leading jewellery stores, tailored for antique styles.</p>
          </div>
          <Link to="/shop" className="text-sm font-semibold text-[var(--color-brand-burgundy)] hover:underline">
            View all products ({products.length})
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              to={`/shop/${c.id}`}
              className="group rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-[var(--color-brand-gold)] hover:shadow-md"
            >
              <p className="font-[family-name:var(--font-display)] text-lg text-[var(--color-brand-ink)] group-hover:text-[var(--color-brand-burgundy)]">
                {c.name}
              </p>
              <p className="mt-1 text-sm text-stone-500">{c.description}</p>
              <span className="mt-3 inline-block text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-gold)]">
                Browse →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#f7f2ea] py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-brand-ink)]">
            Featured picks
          </h2>
          <p className="mt-2 text-stone-600">
            A rotating selection — store owners can update the catalog after signing in at Admin (<code className="rounded bg-stone-200 px-1 text-xs">/admin</code>).
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {featured.length === 0 && (
            <p className="mt-8 text-stone-500">Mark products as featured in the admin to show them here.</p>
          )}
        </div>
      </section>
    </div>
  )
}
