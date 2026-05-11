'use client'

import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { getCartItemCount } from '@/lib/cart'
import { CATEGORIES } from '@/lib/products'

export function Header() {
  const { cart } = useCart()
  const count = getCartItemCount(cart)

  return (
    <header className="bg-white border-b sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-brand-700" aria-label="TechStore home">
          TechStore
        </Link>

        {/* Category nav */}
        <nav aria-label="Main navigation">
          <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/products?category=${cat.slug}`}
                  className="hover:text-brand-700 transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            className="relative flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-brand-700"
            aria-label={`Cart, ${count} items`}
          >
            <span className="text-xl">🛒</span>
            {count > 0 && (
              <span
                data-testid="cart-count"
                className="absolute -top-1.5 -right-2 bg-brand-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center"
              >
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}
