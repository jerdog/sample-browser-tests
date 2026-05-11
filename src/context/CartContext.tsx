'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Cart, Product } from '@/types'
import { createCart, addToCart, removeFromCart, updateQuantity } from '@/lib/cart'

interface CartContextValue {
  cart: Cart
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
}

const CartContext = createContext<CartContextValue | null>(null)

const STORAGE_KEY = 'techstore-cart'

function loadCart(): Cart {
  if (typeof window === 'undefined') return createCart()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : createCart()
  } catch {
    return createCart()
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>(createCart())

  useEffect(() => {
    setCart(loadCart())
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  const addItem = (product: Product, quantity = 1) =>
    setCart((c) => addToCart(c, product, quantity))

  const removeItem = (productId: string) =>
    setCart((c) => removeFromCart(c, productId))

  const update = (productId: string, quantity: number) =>
    setCart((c) => updateQuantity(c, productId, quantity))

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQuantity: update }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
