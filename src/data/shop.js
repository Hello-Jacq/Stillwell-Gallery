import { prints } from './catalogue'

export const storageKey = 'stillwell.cart.v1'
export const sizes = ['8 × 10', '11 × 14', '16 × 20']
export const mats = {
  'Warm Ivory': '#faf0d5',
  'Natural Linen': '#cfbb9e',
  'Soft Charcoal': '#514c45',
  'No matting': 'transparent',
}
export const frames = {
  'Natural Oak': '#cb9965',
  'Dark Walnut': '#684027',
  'Antique Gold': '#ba9249',
  'Matte Black': '#23201c',
}
const prices = { 'Print only': [35, 49, 69], Framed: [109, 159, 199] }

export function unitPrice(item) {
  return prices[item.presentation][sizes.indexOf(item.size)]
}

// Only store the selections. Rebuild prices and artwork from trusted local data.
export function keyOf(item) {
  return [item.number, item.size, item.presentation, item.mat, item.frame].join('|')
}
export function restore(raw) {
  const rows = JSON.parse(raw || '[]')
  if (!Array.isArray(rows)) throw new Error('Invalid cart')
  const cart = []
  for (const row of rows) {
    const { number, size, presentation, mat, frame, quantity } = row || {}
    if (!prints.some((p) => p.number === number) || !sizes.includes(size)) continue
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999) continue
    if (presentation === 'Framed') {
      if (!Object.keys(mats).includes(mat) || !Object.keys(frames).includes(frame)) continue
    } else if (presentation !== 'Print only') continue
    const item = {
      number,
      size,
      presentation,
      mat: presentation === 'Framed' ? mat : null,
      frame: presentation === 'Framed' ? frame : null,
      quantity,
    }
    if (!cart.some((saved) => keyOf(saved) === keyOf(item))) cart.push(item)
  }
  return cart
}
