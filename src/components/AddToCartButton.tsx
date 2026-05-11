'use client'

import { Product } from '@/types'
import { useCart } from '@/context/CartContext'

interface Props {
  product: Product
}

export function AddToCartButton({ product }: Props) {
  const { addItem } = useCart()

  // BUG #7: Button is always rendered as active/clickable regardless of stock.
  // Should check product.inStock and render disabled state when false.
  return (
    <button
      onClick={() => addItem(product)}
      data-testid="add-to-cart"
      className="w-full bg-brand-600 text-white py-3 rounded-lg font-semibold hover:bg-brand-700 transition-colors"
    >
      Add to Cart
    </button>
  )
}
