import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import { formatInr } from '../lib/format'
import { ProductPriceDisplay } from '../components/ProductPriceDisplay'

export function Cart() {
  const { lines, setQty, remove, subtotal } = useCart()
  const { getById } = useProducts()

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-brand-ink)]">
        Your cart
      </h1>

      {lines.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="text-stone-600">Your cart is empty.</p>
          <Link
            to="/shop"
            className="mt-6 inline-block rounded-full bg-[var(--color-brand-ink)] px-8 py-3 text-sm font-semibold text-white hover:bg-[var(--color-brand-burgundy)]"
          >
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {lines.map((line) => {
              const p = getById(line.productId)
              if (!p) return null
              const img = p.images[0]
              return (
                <div
                  key={line.productId}
                  className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm"
                >
                  <Link to={`/product/${p.id}`} className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-stone-100">
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/product/${p.id}`}
                      className="font-[family-name:var(--font-display)] text-lg text-[var(--color-brand-ink)] hover:underline"
                    >
                      {p.name}
                    </Link>
                    <div className="mt-1">
                      <ProductPriceDisplay product={p} size="sm" />
                    </div>
                    <p className="mt-1 text-xs text-stone-500">
                      Line total: {formatInr(p.price * line.qty)}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <label className="flex items-center gap-2 text-sm text-stone-600">
                        Qty
                        <input
                          type="number"
                          min={1}
                          value={line.qty}
                          onChange={(e) => setQty(line.productId, Number(e.target.value) || 1)}
                          className="w-16 rounded border border-stone-300 px-2 py-1 text-center"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => remove(line.productId)}
                        className="text-sm text-red-700 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="h-fit rounded-2xl border border-stone-200 bg-[#f7f2ea] p-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-stone-500">Summary</p>
            <div className="mt-4 flex justify-between text-lg">
              <span>Subtotal</span>
              <span className="font-semibold">{formatInr(subtotal)}</span>
            </div>
            <p className="mt-2 text-xs text-stone-500">Shipping & taxes can be confirmed at checkout.</p>
            <Link
              to="/checkout"
              className="mt-6 block w-full rounded-full bg-[var(--color-brand-ink)] py-3 text-center text-sm font-semibold text-white hover:bg-[var(--color-brand-burgundy)]"
            >
              Proceed to checkout
            </Link>
            <Link
              to="/shop"
              className="mt-3 block w-full text-center text-sm font-medium text-stone-700 hover:underline"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
