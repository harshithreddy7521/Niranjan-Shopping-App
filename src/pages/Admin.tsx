import { useCallback, useMemo, useState } from 'react'
import type { Product } from '../types'
import { CATEGORIES } from '../data/categories'
import { useProducts } from '../context/ProductContext'
import { useAdminSession } from '../context/AdminSessionContext'
import { resetProductsToSeed } from '../lib/storage'
import { formatInr, productPricing } from '../lib/format'
import { AdminOrdersPanel } from '../components/AdminOrdersPanel'

function getAdminPassword(): string {
  const env = import.meta.env.VITE_ADMIN_PASSWORD as string | undefined
  return env && String(env).length > 0 ? String(env) : 'subhanvaya'
}

function newId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `p-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

type AdminTab = 'catalog' | 'orders'

export function Admin() {
  const { products, setProducts, refresh } = useProducts()
  const { isAdmin, loginAdmin, logoutAdmin } = useAdminSession()
  const [tab, setTab] = useState<AdminTab>('catalog')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const [editingId, setEditingId] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [compareAtPrice, setCompareAtPrice] = useState('')
  const [categoryId, setCategoryId] = useState(CATEGORIES[0]?.id ?? 'earrings')
  const [imagesRaw, setImagesRaw] = useState('')
  const [material, setMaterial] = useState('')
  const [featured, setFeatured] = useState(false)
  const [inStock, setInStock] = useState(true)

  const resetForm = useCallback(() => {
    setEditingId(null)
    setName('')
    setDescription('')
    setPrice('')
    setCompareAtPrice('')
    setCategoryId(CATEGORIES[0]?.id ?? 'earrings')
    setImagesRaw('')
    setMaterial('')
    setFeatured(false)
    setInStock(true)
  }, [])

  const startEdit = useCallback((p: Product) => {
    setEditingId(p.id)
    setName(p.name)
    setDescription(p.description)
    setPrice(String(p.price))
    setCompareAtPrice(p.compareAtPrice != null ? String(p.compareAtPrice) : '')
    setCategoryId(p.categoryId)
    setImagesRaw(p.images.join('\n'))
    setMaterial(p.material ?? '')
    setFeatured(!!p.featured)
    setInStock(p.inStock)
  }, [])

  const login = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === getAdminPassword()) {
      loginAdmin()
      setError('')
    } else {
      setError('Incorrect password. Set VITE_ADMIN_PASSWORD in .env for production.')
    }
  }

  const logout = () => {
    logoutAdmin()
    setTab('catalog')
  }

  const saveProduct = (e: React.FormEvent) => {
    e.preventDefault()
    const imgs = imagesRaw
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
    if (imgs.length === 0) {
      alert('Add at least one image URL (one per line).')
      return
    }
    const priceNum = Number(price)
    if (!Number.isFinite(priceNum) || priceNum < 0) {
      alert('Enter a valid sale price.')
      return
    }

    const saleRounded = Math.round(priceNum)
    let compareRounded: number | undefined
    const capRaw = compareAtPrice.trim()
    if (capRaw) {
      const cap = Number(capRaw)
      if (!Number.isFinite(cap) || cap <= 0) {
        alert('Enter a valid original (MRP) price, or leave it empty.')
        return
      }
      if (cap <= saleRounded) {
        alert('Original price must be higher than the sale price to show a discount.')
        return
      }
      compareRounded = Math.round(cap)
    }

    const existing = editingId ? products.find((p) => p.id === editingId) : undefined
    const payload: Product = {
      id: editingId ?? newId(),
      name: name.trim(),
      description: description.trim(),
      price: saleRounded,
      ...(compareRounded != null ? { compareAtPrice: compareRounded } : {}),
      currency: 'INR',
      categoryId,
      images: imgs,
      featured,
      inStock,
      material: material.trim() || undefined,
      createdAt: existing?.createdAt ?? new Date().toISOString(),
    }

    setProducts((prev) => {
      const without = prev.filter((p) => p.id !== payload.id)
      return [...without, payload].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
    })
    resetForm()
  }

  const deleteProduct = (id: string) => {
    if (!confirm('Remove this product from the catalog?')) return
    setProducts((prev) => prev.filter((p) => p.id !== id))
    if (editingId === id) resetForm()
  }

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(products, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `subhanvaya-catalog-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const importJson = (file: File | null) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result)) as unknown
        if (!Array.isArray(data)) throw new Error('Expected an array')
        setProducts(data as Product[])
        refresh()
        alert('Catalog imported. Count: ' + data.length)
      } catch {
        alert('Invalid JSON file.')
      }
    }
    reader.readAsText(file)
  }

  const resetSeed = () => {
    if (!confirm('Reset catalog to built-in sample products? This clears your current catalog in this browser.')) return
    resetProductsToSeed()
    refresh()
    resetForm()
  }

  const sorted = useMemo(
    () => [...products].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [products],
  )

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 md:px-6">
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-brand-ink)]">
          Admin
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Sign in to manage the catalog and process direct orders. Default password is{' '}
          <code className="rounded bg-stone-200 px-1">subhanvaya</code> unless you set{' '}
          <code className="rounded bg-stone-200 px-1">VITE_ADMIN_PASSWORD</code> in{' '}
          <code className="rounded bg-stone-200 px-1">.env</code>.
        </p>
        <form onSubmit={login} className="mt-8 space-y-4">
          <label className="block">
            <span className="text-sm font-medium">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
            />
          </label>
          {error && <p className="text-sm text-red-700">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-full bg-[var(--color-brand-ink)] py-3 text-sm font-semibold text-white"
          >
            Unlock
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-brand-ink)]">
            Admin
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            {tab === 'catalog'
              ? `${products.length} products · saved in this browser`
              : 'Direct orders placed by customers (checkout → Place order directly)'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={logout}
            className="rounded-full bg-stone-200 px-4 py-2 text-sm font-medium"
          >
            Sign out
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-b border-stone-200 pb-3">
        <button
          type="button"
          onClick={() => setTab('catalog')}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            tab === 'catalog'
              ? 'bg-[var(--color-brand-ink)] text-white'
              : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          Catalog
        </button>
        <button
          type="button"
          onClick={() => setTab('orders')}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            tab === 'orders'
              ? 'bg-[var(--color-brand-ink)] text-white'
              : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          Orders
        </button>
      </div>

      {tab === 'orders' && (
        <div className="mt-8">
          <AdminOrdersPanel />
        </div>
      )}

      {tab === 'catalog' && (
      <>
      <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportJson}
            className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium"
          >
            Export JSON
          </button>
          <label className="cursor-pointer rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium">
            Import JSON
            <input
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => importJson(e.target.files?.[0] ?? null)}
            />
          </label>
          <button type="button" onClick={resetSeed} className="rounded-full border border-red-200 px-4 py-2 text-sm text-red-800">
            Reset to samples
          </button>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <form onSubmit={saveProduct} className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="font-[family-name:var(--font-display)] text-xl">
            {editingId ? 'Edit product' : 'Add product'}
          </h2>
          <label className="block">
            <span className="text-sm font-medium">Name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
              required
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Description</span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
              required
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium">Sale price (INR)</span>
              <input
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
                required
              />
              <span className="mt-1 block text-xs text-stone-500">What the customer pays</span>
            </label>
            <label className="block">
              <span className="text-sm font-medium">Original price / MRP (INR, optional)</span>
              <input
                type="number"
                min={0}
                value={compareAtPrice}
                onChange={(e) => setCompareAtPrice(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
                placeholder="Leave empty if no discount"
              />
              <span className="mt-1 block text-xs text-stone-500">
                Must be higher than sale price — shows strikethrough MRP and % off
              </span>
            </label>
          </div>
          <label className="block">
            <span className="text-sm font-medium">Category</span>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5 sm:max-w-md"
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium">Image URLs (one per line)</span>
            <textarea
              value={imagesRaw}
              onChange={(e) => setImagesRaw(e.target.value)}
              rows={4}
              placeholder="https://..."
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5 font-mono text-xs"
              required
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Material (optional)</span>
            <input
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5"
            />
          </label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
              Featured on home
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
              In stock
            </label>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="rounded-full bg-[var(--color-brand-ink)] px-6 py-2.5 text-sm font-semibold text-white">
              {editingId ? 'Update product' : 'Add product'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="rounded-full border border-stone-300 px-6 py-2.5 text-sm">
                Cancel edit
              </button>
            )}
          </div>
        </form>

        <div>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--color-brand-ink)]">All products</h2>
          <ul className="mt-4 max-h-[70vh] space-y-3 overflow-y-auto pr-2">
            {sorted.map((p) => {
              const pr = productPricing(p)
              return (
              <li
                key={p.id}
                className="flex gap-3 rounded-xl border border-stone-200 bg-[#faf8f5] p-3"
              >
                <img src={p.images[0]} alt="" className="h-16 w-16 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-[var(--color-brand-ink)]">{p.name}</p>
                  <p className="text-sm text-stone-600">
                    {pr ? (
                      <>
                        <span className="text-stone-400 line-through">{formatInr(pr.originalPrice)}</span>{' '}
                        <span className="font-semibold text-[var(--color-brand-ink)]">{formatInr(pr.salePrice)}</span>{' '}
                        <span className="text-emerald-800">({pr.percentOff}% off)</span>
                      </>
                    ) : (
                      formatInr(p.price)
                    )}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button type="button" onClick={() => startEdit(p)} className="text-xs font-semibold text-[var(--color-brand-burgundy)] hover:underline">
                      Edit
                    </button>
                    <button type="button" onClick={() => deleteProduct(p.id)} className="text-xs text-red-700 hover:underline">
                      Delete
                    </button>
                  </div>
                </div>
              </li>
              )
            })}
          </ul>
        </div>
      </div>
      </>
      )}
    </div>
  )
}
