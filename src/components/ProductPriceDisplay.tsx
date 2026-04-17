import type { Product } from '../types'
import { formatInr, productPricing } from '../lib/format'

type Size = 'sm' | 'md' | 'lg'

const sizeClasses: Record<
  Size,
  { strike: string; sale: string; badge: string; wrap: string }
> = {
  sm: {
    strike: 'text-sm text-stone-400 line-through',
    sale: 'text-sm font-semibold text-[var(--color-brand-ink)]',
    badge: 'rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-900',
    wrap: 'flex flex-wrap items-center gap-1.5',
  },
  md: {
    strike: 'text-sm text-stone-400 line-through',
    sale: 'text-base font-semibold text-[var(--color-brand-ink)]',
    badge: 'rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-900',
    wrap: 'flex flex-wrap items-baseline gap-2',
  },
  lg: {
    strike: 'text-lg text-stone-400 line-through',
    sale: 'text-2xl font-semibold text-[var(--color-brand-ink)]',
    badge: 'rounded-md bg-emerald-100 px-2.5 py-1 text-sm font-semibold text-emerald-900',
    wrap: 'flex flex-wrap items-baseline gap-3',
  },
}

type Props = {
  product: Product
  size?: Size
  className?: string
}

export function ProductPriceDisplay({ product, size = 'md', className = '' }: Props) {
  const p = productPricing(product)
  const c = sizeClasses[size]

  if (!p) {
    return (
      <span className={`${c.sale} ${className}`}>{formatInr(product.price)}</span>
    )
  }

  return (
    <div className={`${c.wrap} ${className}`}>
      <span className={c.strike}>{formatInr(p.originalPrice)}</span>
      <span className={c.sale}>{formatInr(p.salePrice)}</span>
      <span className={c.badge}>{p.percentOff}% off</span>
    </div>
  )
}
