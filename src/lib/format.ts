import type { Product } from '../types'

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

/** When `compareAtPrice` is set and above sale price, returns MRP, sale, and rounded % off */
export function productPricing(product: Product): {
  salePrice: number
  originalPrice: number
  percentOff: number
} | null {
  const mrp = product.compareAtPrice
  const sale = product.price
  if (mrp == null || !Number.isFinite(mrp) || mrp <= 0) return null
  if (sale >= mrp) return null
  const percentOff = Math.round(((mrp - sale) / mrp) * 100)
  if (percentOff <= 0) return null
  return { salePrice: sale, originalPrice: mrp, percentOff }
}

export function orderLineText(p: Product, qty: number): string {
  const pr = productPricing(p)
  const lineTotal = formatInr(p.price * qty)
  if (!pr) return `• ${p.name} × ${qty} — ${lineTotal}`
  const mrpTotal = formatInr(pr.originalPrice * qty)
  return `• ${p.name} × ${qty} — ${lineTotal} (MRP ${mrpTotal}, ${pr.percentOff}% off)`
}

/** Digits only, country code without + — e.g. 919876543210 */
export function whatsappOrderUrl(message: string): string {
  const num = import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined
  const phone = (num && String(num).replace(/\D/g, '')) || ''
  const base = phone
    ? `https://wa.me/${phone}`
    : 'https://wa.me/'
  const text = encodeURIComponent(message)
  return `${base}?text=${text}`
}

export function enquiryUrl(productName: string): string {
  const msg = `Hello Subhanvaya Elegance,\n\nI would like to enquire about: ${productName}\n\n`
  return whatsappOrderUrl(msg)
}
