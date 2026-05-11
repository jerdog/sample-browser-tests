import Link from 'next/link'
import { Product } from '@/types'
import { formatPrice } from '@/lib/products'

interface Props {
  product: Product
}

export function ProductCard({ product }: Props) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-white border rounded-2xl overflow-hidden hover:shadow-md transition-shadow flex flex-col"
      data-testid="product-card"
    >
      {/* Image placeholder */}
      <div className="bg-gray-100 h-44 flex items-center justify-center text-5xl">
        📦
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-900 group-hover:text-brand-700 transition-colors mb-1">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 flex-1">{product.description}</p>

        <div className="mt-3 flex items-center justify-between">
          <span className="font-bold text-gray-900">{formatPrice(product.price)}</span>
          {!product.inStock && (
            <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
              Out of Stock
            </span>
          )}
        </div>

        {/* Tags */}
        <div className="mt-2 flex flex-wrap gap-1">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
