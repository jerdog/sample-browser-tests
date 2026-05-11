import { getAllProducts, getProductsByCategory, CATEGORIES } from '@/lib/products'
import { ProductCard } from '@/components/ProductCard'
import Link from 'next/link'

interface Props {
  searchParams: { category?: string; q?: string }
}

export default function ProductsPage({ searchParams }: Props) {
  const { category, q } = searchParams

  let products = getAllProducts()
  let pageTitle = 'All Products'

  if (category) {
    // Uses getProductsByCategory which has Bug #4 (case-sensitive mismatch)
    products = getProductsByCategory(category)
    const cat = CATEGORIES.find((c) => c.slug === category)
    pageTitle = cat ? cat.name : 'Products'
  }

  if (q) {
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.description.toLowerCase().includes(q.toLowerCase())
    )
    pageTitle = `Search results for "${q}"`
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline">Home</Link>
        {' / '}
        <span className="text-gray-900 font-medium">{pageTitle}</span>
      </nav>

      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="w-48 shrink-0 hidden md:block">
          <h3 className="font-semibold text-gray-700 mb-3">Categories</h3>
          <ul className="space-y-1">
            <li>
              <Link
                href="/products"
                className={`block px-3 py-1.5 rounded-lg text-sm hover:bg-brand-50 ${!category ? 'bg-brand-100 text-brand-700 font-medium' : 'text-gray-600'}`}
              >
                All
              </Link>
            </li>
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/products?category=${cat.slug}`}
                  className={`block px-3 py-1.5 rounded-lg text-sm hover:bg-brand-50 ${category === cat.slug ? 'bg-brand-100 text-brand-700 font-medium' : 'text-gray-600'}`}
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {/* Grid */}
        <div className="flex-1">
          <p className="text-sm text-gray-500 mb-4">
            {products.length} product{products.length !== 1 ? 's' : ''} found
          </p>

          {products.length === 0 ? (
            <div className="py-16 text-center text-gray-500">
              <p className="text-lg font-medium mb-2">No products found</p>
              <Link href="/products" className="text-brand-600 hover:underline text-sm">
                Browse all products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
