export interface Product {
  id: string
  name: string
  description: string
  /** Selling price (what the customer pays) */
  price: number
  /** Optional original / list / MRP — must be greater than `price` to show a discount */
  compareAtPrice?: number
  currency: string
  categoryId: string
  images: string[]
  featured?: boolean
  inStock: boolean
  material?: string
  createdAt: string
}

export interface CartLine {
  productId: string
  qty: number
}

export interface CategoryDef {
  id: string
  name: string
  description: string
}

/** Direct orders appear in Admin; WhatsApp checkout is not stored here */
export type OrderChannel = 'direct' | 'whatsapp'

export type OrderStatus =
  | 'ordered'
  | 'processing'
  | 'tracking'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export interface OrderLineSnapshot {
  productId: string
  name: string
  qty: number
  unitPrice: number
}

export interface CustomerDetails {
  name: string
  email: string
  phone: string
  address: string
  pincode: string
  note?: string
}

export interface Order {
  id: string
  createdAt: string
  channel: OrderChannel
  customer: CustomerDetails
  lines: OrderLineSnapshot[]
  subtotal: number
  status: OrderStatus
}
