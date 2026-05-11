import { Product, Category } from '@/types'

export const TAX_RATE = 0.2

// BUG #1: Tax calculation uses integer rounding that drops cents in edge cases.
// Should be: Math.round((price / (1 + TAX_RATE)) * 100) / 100
// This produces wrong pre-tax display for prices not divisible by 1.2
export function getPreTaxPrice(price: number): number {
  return Math.round(price / 1.2)
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export const CATEGORIES: Category[] = [
  {
    id: 'laptops',
    name: 'Laptops',
    slug: 'laptops',
    description: 'Portable computing for work and play.',
  },
  {
    id: 'desktops',
    name: 'Desktops',
    slug: 'desktops',
    description: 'Powerful desktop workstations.',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    slug: 'accessories',
    description: 'Keyboards, mice, cables and more.',
  },
  // BUG #2: "Monitors" category exists in nav data but has zero products in the
  // PRODUCTS array below — a customer clicking it hits an empty page.
  {
    id: 'monitors',
    name: 'Monitors',
    slug: 'monitors',
    description: 'High-resolution displays.',
  },
]

export const PRODUCTS: Product[] = [
  {
    id: '1',
    slug: 'probook-15',
    name: 'ProBook 15',
    description:
      'A lightweight professional laptop with a stunning 15" display and all-day battery life.',
    price: 1440,
    category: 'Laptops',
    inStock: true,
    stockCount: 12,
    images: ['/images/probook-15.jpg'],
    featured: true,
    tags: ['laptop', 'professional', 'lightweight'],
    specs: {
      CPU: 'Intel Core i7-1355U',
      RAM: '16GB DDR5',
      Storage: '512GB NVMe SSD',
      Display: '15.6" FHD IPS',
      Battery: '72Wh',
    },
  },
  {
    id: '2',
    slug: 'ultraslim-13',
    name: 'UltraSlim 13',
    description:
      'Feather-light at just 2.2 lbs, the UltraSlim 13 is perfect for the mobile professional.',
    price: 1080,
    category: 'Laptops',
    inStock: false,
    stockCount: 0,
    images: ['/images/ultraslim-13.jpg'],
    // BUG #3: Out-of-stock product is marked featured=true and appears on the
    // homepage Featured section, giving the impression it's available.
    featured: true,
    tags: ['laptop', 'ultralight', 'travel'],
    specs: {
      CPU: 'Apple M3',
      RAM: '8GB Unified',
      Storage: '256GB SSD',
      Display: '13.3" Retina',
      Battery: '58Wh',
    },
  },
  {
    id: '3',
    slug: 'deskpro-tower',
    name: 'DeskPro Tower',
    description:
      'A configurable tower workstation built for demanding creative and engineering workflows.',
    price: 2160,
    category: 'desktops',
    inStock: true,
    stockCount: 5,
    images: ['/images/deskpro-tower.jpg'],
    featured: true,
    tags: ['desktop', 'workstation', 'powerful'],
    specs: {
      CPU: 'AMD Ryzen 9 7950X',
      RAM: '32GB DDR5',
      Storage: '1TB NVMe SSD',
      GPU: 'NVIDIA RTX 4070',
    },
  },
  {
    id: '4',
    slug: 'mech-keyboard-pro',
    name: 'MechKeyboard Pro',
    description:
      'Full-size mechanical keyboard with Cherry MX switches and per-key RGB lighting.',
    price: 144,
    category: 'Accessories',
    inStock: true,
    stockCount: 34,
    images: ['/images/mech-keyboard.jpg'],
    featured: false,
    tags: ['keyboard', 'mechanical', 'rgb'],
    specs: {
      Switches: 'Cherry MX Red',
      Layout: 'Full-size (104-key)',
      Backlight: 'Per-key RGB',
      Connection: 'USB-C / Bluetooth 5.0',
    },
  },
  {
    id: '5',
    slug: 'wireless-mouse-x',
    name: 'Wireless Mouse X',
    description:
      'Ergonomic wireless mouse with 4000 DPI sensor and 90-day battery life.',
    price: 72,
    category: 'Accessories',
    inStock: true,
    stockCount: 88,
    images: ['/images/wireless-mouse.jpg'],
    featured: false,
    tags: ['mouse', 'wireless', 'ergonomic'],
    specs: {
      DPI: 'Up to 4000',
      Battery: '90 days',
      Connection: '2.4GHz / Bluetooth',
      Buttons: '7 programmable',
    },
  },
  {
    id: '6',
    slug: 'usb-c-hub-7port',
    name: 'USB-C Hub 7-Port',
    description:
      'Expand your laptop connectivity with 7 ports including 4K HDMI, 3x USB-A, and 100W PD.',
    price: 96,
    category: 'Accessories',
    inStock: true,
    stockCount: 55,
    images: ['/images/usb-hub.jpg'],
    featured: false,
    tags: ['hub', 'usb-c', 'connectivity'],
    specs: {
      Ports: '7 (HDMI, 3x USB-A, 2x USB-C, SD)',
      'Power Delivery': '100W',
      'HDMI Output': '4K@60Hz',
      Compatibility: 'USB-C laptops',
    },
  },
]

export function getAllProducts(): Product[] {
  return PRODUCTS
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}

// BUG #4: Case-sensitive category filter. Product categories in PRODUCTS use
// mixed case ('Laptops', 'desktops', 'Accessories') but CATEGORIES uses
// lowercase slugs. This function compares slug to category directly, so
// filtering by 'laptops' fails to match products with category 'Laptops'.
export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.category === categorySlug)
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured)
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase()
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  )
}
