import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { productPricing } from '../lib/format'
import { ProductPriceDisplay } from './ProductPriceDisplay'
import { useCart } from '../context/CartContext'
import { categoryById } from '../data/categories'

type Props = { product: Product }

export function ProductCard({ product }: Props) {
  const { add } = useCart()
  const cat = categoryById(product.categoryId)
  const img = product.images[0] ?? ''
  const discount = productPricing(product)

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition hover:shadow-md">
      <Link to={`/product/${product.id}`} className="relative aspect-[4/5] overflow-hidden bg-stone-100">
        <img
          src={img}
          alt=""
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {!product.inStock && (
          <span className="absolute left-3 top-3 rounded-full bg-stone-900/80 px-2 py-1 text-xs text-white">
            Out of stock
          </span>
        )}
        {product.featured && product.inStock && (
          <span className="absolute left-3 top-3 rounded-full bg-[var(--color-brand-burgundy)] px-2 py-1 text-xs text-white">
            Featured
          </span>
        )}
        {discount && product.inStock && (
          <span className="absolute right-3 top-3 rounded-full bg-emerald-800 px-2 py-1 text-xs font-semibold text-white shadow">
            {discount.percentOff}% off
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs uppercase tracking-wider text-stone-500">{cat?.name ?? 'Jewellery'}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg leading-snug text-[var(--color-brand-ink)] hover:underline">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-stone-600">{product.description}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <ProductPriceDisplay product={product} size="md" />
          <div className="flex gap-2">
            <Link
              to={`/product/${product.id}`}
              className="rounded-full border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-800 hover:bg-stone-50"
            >
              Details
            </Link>
            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => add(product.id, 1)}
              className="rounded-full bg-[var(--color-brand-ink)] px-3 py-1.5 text-xs font-medium text-white disabled:cursor-not-allowed disabled:opacity-50 hover:bg-[var(--color-brand-burgundy)]"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
