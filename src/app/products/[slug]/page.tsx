import { getProductBySlug, getAllProducts, getPreTaxPrice, formatPrice } from '@/lib/products'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { AddToCartButton } from '@/components/AddToCartButton'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }))
}

export default function ProductDetailPage({ params }: Props) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const preTax = getPreTaxPrice(product.price)

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* BUG #6: Breadcrumb skips the category level entirely.
          Should be: Home / {category} / {product name}
          Instead renders: Home / {product name} */}
      <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline">Home</Link>
        {' / '}
        <span className="text-gray-900 font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Image */}
        <div className="bg-white rounded-2xl border p-8 flex items-center justify-center min-h-64">
          <div className="text-gray-300 text-6xl">📦</div>
        </div>

        {/* Details */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>

          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-2xl font-bold text-gray-900">{formatPrice(product.price)}</span>
            <span className="text-sm text-gray-500">
              Ex. Tax: {formatPrice(preTax)}
            </span>
          </div>

          {/* Stock badge */}
          <div className="mb-4">
            {product.inStock ? (
              <span
                data-testid="stock-badge"
                className="inline-block bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full"
              >
                In Stock ({product.stockCount} available)
              </span>
            ) : (
              <span
                data-testid="stock-badge"
                className="inline-block bg-red-100 text-red-800 text-xs font-medium px-2.5 py-1 rounded-full"
              >
                Out of Stock
              </span>
            )}
          </div>

          <p className="text-gray-600 mb-6">{product.description}</p>

          {/* Add to cart — BUG #7: shown even when out of stock (no disabled state) */}
          <AddToCartButton product={product} />

          {/* Specs */}
          {Object.keys(product.specs).length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Specifications</h2>
              <dl className="divide-y divide-gray-100 border rounded-xl overflow-hidden">
                {Object.entries(product.specs).map(([key, value]) => (
                  // BUG #8: missing key prop on the <dt> fragment inside the map.
                  // React will log a warning but won't crash. This is a code
                  // quality issue caught by linting / review, not test failure.
                  <div key={key} className="flex px-4 py-2 bg-white even:bg-gray-50 text-sm">
                    <dt className="w-32 font-medium text-gray-500 shrink-0">{key}</dt>
                    <dd className="text-gray-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
