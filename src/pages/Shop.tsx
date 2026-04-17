import { Link, useParams } from 'react-router-dom'
import { CATEGORIES, categoryById } from '../data/categories'
import { ProductCard } from '../components/ProductCard'
import { useProducts } from '../context/ProductContext'

export function Shop() {
  const { categoryId } = useParams()
  const { products, byCategory } = useProducts()

  const active = categoryId ? categoryById(categoryId) : undefined
  const list = categoryId ? byCategory(categoryId) : products

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-brand-ink)] md:text-4xl">
        {active ? active.name : 'All jewellery'}
      </h1>
      <p className="mt-2 max-w-2xl text-stone-600">
        {active
          ? active.description
          : 'Browse every piece — filter by category using the links below.'}
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          to="/shop"
          className={`rounded-full px-4 py-2 text-sm font-medium ${
            !categoryId
              ? 'bg-[var(--color-brand-ink)] text-white'
              : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          All
        </Link>
        {CATEGORIES.map((c) => (
          <Link
            key={c.id}
            to={`/shop/${c.id}`}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              categoryId === c.id
                ? 'bg-[var(--color-brand-ink)] text-white'
                : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {list.length === 0 && (
        <p className="mt-16 text-center text-stone-500">
          No products in this category yet. Add items from{' '}
          <Link className="font-medium text-[var(--color-brand-burgundy)] underline" to="/admin">
            Admin sign-in
          </Link>
          .
        </p>
      )}
    </div>
  )
}
