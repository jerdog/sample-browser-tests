export interface Product {
  id: string
  slug: string
  name: string
  description: string
  price: number        // price including tax
  category: string
  inStock: boolean
  stockCount: number
  images: string[]
  featured: boolean
  tags: string[]
  specs: Record<string, string>
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Cart {
  items: CartItem[]
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
}
