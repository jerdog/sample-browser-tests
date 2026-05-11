'use client'

import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/products'
import { getCartTotal, getCartItemCount } from '@/lib/cart'
import Link from 'next/link'

export default function CartPage() {
  const { cart, removeItem, updateQuantity } = useCart()
  const total = getCartTotal(cart)
  const count = getCartItemCount(cart)

  if (count === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
        <p className="text-gray-500 mb-8">Add some products and come back.</p>
        <Link
          href="/products"
          className="inline-block bg-brand-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-700 transition-colors"
        >
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="space-y-4 mb-8">
        {cart.items.map((item) => (
          <div
            key={item.product.id}
            className="flex items-center gap-4 bg-white border rounded-xl p-4"
            data-testid="cart-item"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-2xl shrink-0">
              📦
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 truncate">{item.product.name}</p>
              <p className="text-sm text-gray-500">{formatPrice(item.product.price)} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                className="w-7 h-7 rounded-full border text-gray-600 hover:bg-gray-100 flex items-center justify-center text-sm"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-6 text-center text-sm font-medium" data-testid="item-quantity">
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                className="w-7 h-7 rounded-full border text-gray-600 hover:bg-gray-100 flex items-center justify-center text-sm"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <div className="text-right shrink-0">
              <p className="font-semibold text-gray-900" data-testid="item-subtotal">
                {formatPrice(item.product.price * item.quantity)}
              </p>
            </div>
            <button
              onClick={() => removeItem(item.product.id)}
              className="text-gray-400 hover:text-red-500 transition-colors ml-2"
              aria-label={`Remove ${item.product.name}`}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Order summary */}
      <div className="bg-white border rounded-xl p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Order Summary</h2>
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Subtotal ({count} item{count !== 1 ? 's' : ''})</span>
          {/* Displays total from getCartTotal which has Bug #5 */}
          <span data-testid="cart-total">{formatPrice(total)}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600 mb-4">
          <span>Shipping</span>
          <span className="text-green-600">Free</span>
        </div>
        <div className="flex justify-between font-bold text-gray-900 text-lg border-t pt-4">
          <span>Total</span>
          <span data-testid="order-total">{formatPrice(total)}</span>
        </div>
        <button className="w-full mt-6 bg-brand-600 text-white py-3 rounded-lg font-semibold hover:bg-brand-700 transition-colors">
          Proceed to Checkout
        </button>
      </div>
    </div>
  )
}
