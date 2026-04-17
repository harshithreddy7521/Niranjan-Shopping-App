import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useProducts } from '../context/ProductContext'
import { useCart } from '../context/CartContext'
import { categoryById } from '../data/categories'
import { formatInr, enquiryUrl, productPricing, whatsappOrderUrl } from '../lib/format'
import { ProductPriceDisplay } from '../components/ProductPriceDisplay'

export function ProductDetail() {
  const { id } = useParams()
  const { getById } = useProducts()
  const { add } = useCart()
  const product = id ? getById(id) : undefined
  const [imgIndex, setImgIndex] = useState(0)

  const enquiryLink = useMemo(() => {
    if (!product) return '#'
    return enquiryUrl(product.name)
  }, [product])

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center md:px-6">
        <p className="text-stone-600">Product not found.</p>
        <Link className="mt-4 inline-block text-[var(--color-brand-burgundy)] underline" to="/shop">
          Back to shop
        </Link>
      </div>
    )
  }

  const cat = categoryById(product.categoryId)
  const mainImg = product.images[imgIndex] ?? product.images[0]
  const pricing = productPricing(product)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <nav className="text-sm text-stone-500">
        <Link className="hover:text-[var(--color-brand-burgundy)]" to="/">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link className="hover:text-[var(--color-brand-burgundy)]" to="/shop">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <span className="text-stone-800">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-stone-200 bg-stone-100">
            <img src={mainImg} alt="" className="h-full w-full object-cover" />
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {product.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setImgIndex(i)}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${
                    i === imgIndex ? 'border-[var(--color-brand-gold)]' : 'border-transparent'
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-brand-gold)]">
            {cat?.name ?? 'Jewellery'}
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-[var(--color-brand-ink)]">
            {product.name}
          </h1>
          <div className="mt-4">
            <ProductPriceDisplay product={product} size="lg" />
          </div>
          {product.material && (
            <p className="mt-2 text-sm text-stone-600">
              <span className="font-medium text-stone-800">Material:</span> {product.material}
            </p>
          )}
          <p className="mt-6 text-stone-700 leading-relaxed">{product.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => add(product.id, 1)}
              className="rounded-full bg-[var(--color-brand-ink)] px-8 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 hover:bg-[var(--color-brand-burgundy)]"
            >
              {product.inStock ? 'Add to cart' : 'Out of stock'}
            </button>
            <a
              href={enquiryLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-stone-400 bg-white px-8 py-3 text-sm font-semibold text-[var(--color-brand-ink)] hover:bg-stone-50"
            >
              Enquire on WhatsApp
            </a>
          </div>

          <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--color-brand-ink)]">
              Enquire about this piece
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              Prefer the enquiry form? Open it with this product pre-filled:{' '}
              <Link
                className="font-medium text-[var(--color-brand-burgundy)] underline"
                to={`/contact?product=${encodeURIComponent(product.name)}`}
              >
                Enquire about {product.name}
              </Link>
              .
            </p>
            <a
              href={whatsappOrderUrl(
                `Enquiry: ${product.name} — ${formatInr(product.price)}${
                  pricing
                    ? ` (MRP ${formatInr(pricing.originalPrice)}, ${pricing.percentOff}% off)`
                    : ''
                }\n\nMy question: `,
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex text-sm font-semibold text-[var(--color-brand-burgundy)] hover:underline"
            >
              Open WhatsApp with product details →
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
