import { Link, Outlet } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAdminSession } from '../context/AdminSessionContext'

export function Layout() {
  const { totalQty } = useCart()
  const { isAdmin } = useAdminSession()

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[var(--color-brand-paper)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <Link to="/" className="group flex flex-col leading-tight">
            <span className="font-[family-name:var(--font-display)] text-2xl tracking-wide text-[var(--color-brand-ink)] md:text-3xl">
              Subhanvaya Elegance
            </span>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-brand-gold)]">
              Antique Jewellery
            </span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <Link className="text-stone-700 hover:text-[var(--color-brand-burgundy)]" to="/shop">
              Shop
            </Link>
            <Link className="text-stone-700 hover:text-[var(--color-brand-burgundy)]" to="/contact">
              Enquire
            </Link>
            <Link className="text-stone-700 hover:text-[var(--color-brand-burgundy)]" to="/orders">
              My orders
            </Link>
            {isAdmin && (
              <Link
                className="text-stone-700 hover:text-[var(--color-brand-burgundy)]"
                to="/admin"
              >
                Admin
              </Link>
            )}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/cart"
              className="relative rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-[var(--color-brand-ink)] shadow-sm transition hover:border-[var(--color-brand-gold)]"
            >
              Cart
              {totalQty > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-brand-burgundy)] px-1 text-[11px] text-white">
                  {totalQty}
                </span>
              )}
            </Link>
          </div>
        </div>
        <div className="border-t border-stone-100 md:hidden">
          <div className="mx-auto flex max-w-6xl gap-4 overflow-x-auto px-4 py-2 text-sm">
            <Link className="whitespace-nowrap text-stone-600" to="/shop">
              Shop
            </Link>
            <Link className="whitespace-nowrap text-stone-600" to="/contact">
              Enquire
            </Link>
            <Link className="whitespace-nowrap text-stone-600" to="/orders">
              Orders
            </Link>
            {isAdmin && (
              <Link className="whitespace-nowrap text-stone-600" to="/admin">
                Admin
              </Link>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-stone-200 bg-[#f3ede6]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
          <div>
            <p className="font-[family-name:var(--font-display)] text-xl text-[var(--color-brand-ink)]">
              Subhanvaya Elegance
            </p>
            <p className="mt-2 text-sm text-stone-600">
              Curated antique and heritage-inspired jewellery. New pieces added regularly — shop
              by category or send us an enquiry for custom styling.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-stone-500">
              Shop
            </p>
            <ul className="mt-3 space-y-2 text-sm text-stone-700">
              <li>
                <Link className="hover:text-[var(--color-brand-burgundy)]" to="/shop">
                  All categories
                </Link>
              </li>
              <li>
                <Link className="hover:text-[var(--color-brand-burgundy)]" to="/cart">
                  Cart & checkout
                </Link>
              </li>
              <li>
                <Link className="hover:text-[var(--color-brand-burgundy)]" to="/orders">
                  My orders
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-stone-500">
              Contact
            </p>
            <p className="mt-3 text-sm text-stone-600">
              Use the enquiry form or WhatsApp from any product page. We reply within one business
              day.
            </p>
          </div>
        </div>
        <div className="border-t border-stone-200/80 py-4 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} Subhanvaya Elegance. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
