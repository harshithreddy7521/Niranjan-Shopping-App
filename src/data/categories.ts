import type { CategoryDef } from '../types'

/** Antique & heritage-focused categories — expandable anytime */
export const CATEGORIES: CategoryDef[] = [
  { id: 'earrings', name: 'Earrings', description: 'Jhumkas, studs, and temple drops' },
  { id: 'finger-rings', name: 'Finger Rings', description: 'Cocktail, band, and statement rings' },
  { id: 'chokers', name: 'Chokers', description: 'Close-fit necklaces with antique finish' },
  { id: 'necklaces', name: 'Necklaces', description: 'Long haar, haram, and layered sets' },
  { id: 'bracelets', name: 'Bracelets', description: 'Kadas and delicate wrist pieces' },
  { id: 'bangles', name: 'Bangles', description: 'Stackable and single statement bangles' },
  { id: 'pendants', name: 'Pendants', description: 'Lockets and focal charms' },
  { id: 'maang-tikka', name: 'Maang Tikka', description: 'Forehead jewels for festive looks' },
  { id: 'nose-pins', name: 'Nose Pins', description: 'Naths and minimal studs' },
  { id: 'anklets', name: 'Anklets', description: 'Payal and ghungroo styles' },
]

export function categoryById(id: string): CategoryDef | undefined {
  return CATEGORIES.find((c) => c.id === id)
}
