import {
  getAllProducts,
  getProductBySlug,
  getProductsByCategory,
  getFeaturedProducts,
  getPreTaxPrice,
  formatPrice,
  searchProducts,
} from '@/lib/products'

describe('getAllProducts', () => {
  it('returns all products', () => {
    expect(getAllProducts().length).toBeGreaterThan(0)
  })
})

describe('getProductBySlug', () => {
  it('returns the correct product', () => {
    const p = getProductBySlug('probook-15')
    expect(p?.name).toBe('ProBook 15')
  })

  it('returns undefined for unknown slug', () => {
    expect(getProductBySlug('does-not-exist')).toBeUndefined()
  })
})

describe('getFeaturedProducts', () => {
  it('returns only featured products', () => {
    const featured = getFeaturedProducts()
    expect(featured.every((p) => p.featured)).toBe(true)
  })

  // NOTE: No test verifies that featured products are all in-stock.
  // Bug #3 (out-of-stock featured product) goes undetected here.
})

describe('getProductsByCategory', () => {
  it('returns laptops by category slug', () => {
    // This test will FAIL due to Bug #4 (case-sensitive filter).
    // 'laptops' slug does not match products with category 'Laptops'.
    const laptops = getProductsByCategory('laptops')
    expect(laptops.length).toBeGreaterThan(0)
  })

  // GAP: No test for desktops or accessories category filtering.
  // GAP: No test verifying returned products belong to the requested category.
})

describe('getPreTaxPrice', () => {
  it('calculates pre-tax price for a round amount', () => {
    // $1200 / 1.2 = $1000 exactly — this passes even with the buggy rounding
    expect(getPreTaxPrice(1200)).toBe(1000)
  })

  // GAP: No test for prices that produce non-integer pre-tax values.
  // e.g. getPreTaxPrice(1440) should be 1200.00 — passes fine.
  // But getPreTaxPrice(1081) should be 900.83 — buggy impl returns 901 (rounded).
  // This gap means Bug #1 is not caught by unit tests.
})

describe('formatPrice', () => {
  it('formats a number as USD currency', () => {
    expect(formatPrice(1500)).toBe('$1,500.00')
  })

  it('formats zero', () => {
    expect(formatPrice(0)).toBe('$0.00')
  })
})

describe('searchProducts', () => {
  it('finds products by name', () => {
    const results = searchProducts('ProBook')
    expect(results.some((p) => p.slug === 'probook-15')).toBe(true)
  })

  it('returns empty array for no match', () => {
    expect(searchProducts('xyznonexistent')).toHaveLength(0)
  })

  // GAP: No test for searching by tag or description.
})
