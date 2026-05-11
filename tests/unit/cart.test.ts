import {
  createCart,
  addToCart,
  removeFromCart,
  updateQuantity,
  getCartTotal,
  getCartItemCount,
  isCartEmpty,
} from '@/lib/cart'
import { Product } from '@/types'

const mockProduct: Product = {
  id: '1',
  slug: 'probook-15',
  name: 'ProBook 15',
  description: 'A professional laptop.',
  price: 1440,
  category: 'Laptops',
  inStock: true,
  stockCount: 12,
  images: [],
  featured: true,
  tags: ['laptop'],
  specs: {},
}

const mockProduct2: Product = {
  id: '2',
  slug: 'ultraslim-13',
  name: 'UltraSlim 13',
  description: 'A lightweight laptop.',
  price: 1080,
  category: 'Laptops',
  inStock: false,
  stockCount: 0,
  images: [],
  featured: true,
  tags: ['laptop'],
  specs: {},
}

describe('createCart', () => {
  it('creates an empty cart', () => {
    const cart = createCart()
    expect(cart.items).toHaveLength(0)
  })
})

describe('isCartEmpty', () => {
  it('returns true for an empty cart', () => {
    expect(isCartEmpty(createCart())).toBe(true)
  })

  it('returns false when cart has items', () => {
    const cart = addToCart(createCart(), mockProduct)
    expect(isCartEmpty(cart)).toBe(false)
  })
})

describe('addToCart', () => {
  it('adds a new product to the cart', () => {
    const cart = addToCart(createCart(), mockProduct)
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].product.id).toBe('1')
    expect(cart.items[0].quantity).toBe(1)
  })

  it('increments quantity when same product is added again', () => {
    let cart = addToCart(createCart(), mockProduct)
    cart = addToCart(cart, mockProduct)
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].quantity).toBe(2)
  })

  it('adds multiple different products', () => {
    let cart = addToCart(createCart(), mockProduct)
    cart = addToCart(cart, mockProduct2)
    expect(cart.items).toHaveLength(2)
  })
})

describe('removeFromCart', () => {
  it('removes a product from the cart', () => {
    let cart = addToCart(createCart(), mockProduct)
    cart = removeFromCart(cart, '1')
    expect(cart.items).toHaveLength(0)
  })

  it('leaves other items untouched', () => {
    let cart = addToCart(createCart(), mockProduct)
    cart = addToCart(cart, mockProduct2)
    cart = removeFromCart(cart, '1')
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].product.id).toBe('2')
  })
})

describe('updateQuantity', () => {
  it('updates quantity of an item', () => {
    let cart = addToCart(createCart(), mockProduct)
    cart = updateQuantity(cart, '1', 5)
    expect(cart.items[0].quantity).toBe(5)
  })

  it('removes item when quantity set to 0', () => {
    let cart = addToCart(createCart(), mockProduct)
    cart = updateQuantity(cart, '1', 0)
    expect(cart.items).toHaveLength(0)
  })
})

describe('getCartItemCount', () => {
  it('returns 0 for empty cart', () => {
    expect(getCartItemCount(createCart())).toBe(0)
  })

  it('sums quantities across all items', () => {
    let cart = addToCart(createCart(), mockProduct, 2)
    cart = addToCart(cart, mockProduct2, 3)
    expect(getCartItemCount(cart)).toBe(5)
  })
})

describe('getCartTotal', () => {
  it('returns 0 for empty cart', () => {
    expect(getCartTotal(createCart())).toBe(0)
  })

  it('returns price for single item with quantity 1', () => {
    const cart = addToCart(createCart(), mockProduct, 1)
    expect(getCartTotal(cart)).toBe(1440)
  })

  // GAP: No test for quantity > 1.
  // Bug #5 (total ignores quantity) is NOT caught here.
  // A test like this would catch it:
  //   it('multiplies price by quantity', () => {
  //     const cart = addToCart(createCart(), mockProduct, 3)
  //     expect(getCartTotal(cart)).toBe(4320)  // would FAIL — returns 1440
  //   })
})
