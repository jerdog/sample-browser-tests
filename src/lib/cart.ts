import { Cart, CartItem, Product } from '@/types'

export function createCart(): Cart {
  return { items: [] }
}

export function addToCart(cart: Cart, product: Product, quantity = 1): Cart {
  const existing = cart.items.find((i) => i.product.id === product.id)
  if (existing) {
    return {
      items: cart.items.map((i) =>
        i.product.id === product.id
          ? { ...i, quantity: i.quantity + quantity }
          : i
      ),
    }
  }
  return { items: [...cart.items, { product, quantity }] }
}

export function removeFromCart(cart: Cart, productId: string): Cart {
  return { items: cart.items.filter((i) => i.product.id !== productId) }
}

export function updateQuantity(cart: Cart, productId: string, quantity: number): Cart {
  if (quantity <= 0) return removeFromCart(cart, productId)
  return {
    items: cart.items.map((i) =>
      i.product.id === productId ? { ...i, quantity } : i
    ),
  }
}

// BUG #5: Cart total ignores quantity — sums product prices without multiplying
// by quantity. A cart with 3x $100 items returns $100 instead of $300.
export function getCartTotal(cart: Cart): number {
  return cart.items.reduce((sum, item) => sum + item.product.price, 0)
}

export function getCartItemCount(cart: Cart): number {
  return cart.items.reduce((sum, item) => sum + item.quantity, 0)
}

export function isCartEmpty(cart: Cart): boolean {
  return cart.items.length === 0
}
