import Link from 'next/link'
import { getFeaturedProducts, CATEGORIES } from '@/lib/products'
import { ProductCard } from '@/components/ProductCard'

export default function HomePage() {
  const featured = getFeaturedProducts()

  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-900 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Premium Electronics, Delivered Fast</h1>
          <p className="text-brand-100 text-lg mb-8 max-w-xl">
            Laptops, desktops, and accessories from the world's leading brands.
            Free shipping on orders over $500.
          </p>
          <Link
            href="/products"
            className="inline-block bg-brand-500 hover:bg-brand-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Shop All Products
          </Link>
        </div>
      </section>

      {/* Category nav */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="border rounded-xl p-5 text-center hover:border-brand-500 hover:shadow transition-all bg-white"
            >
              <span className="font-semibold text-gray-800">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}
