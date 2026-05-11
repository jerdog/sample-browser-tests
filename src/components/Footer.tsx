import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div>
          <p className="text-white font-semibold mb-3">TechStore</p>
          <p className="leading-relaxed">
            Premium electronics with expert support and fast, free shipping on orders over $500.
          </p>
        </div>

        <div>
          <p className="text-white font-semibold mb-3">Shop</p>
          <ul className="space-y-2">
            <li><Link href="/products?category=laptops" className="hover:text-white transition-colors">Laptops</Link></li>
            <li><Link href="/products?category=desktops" className="hover:text-white transition-colors">Desktops</Link></li>
            <li><Link href="/products?category=accessories" className="hover:text-white transition-colors">Accessories</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-white font-semibold mb-3">Company</p>
          <ul className="space-y-2">
            {/* BUG is in products.ts / getProductsByCategory; footer links themselves are fine
                except About Us below which points to a non-existent route */}
            <li>
              {/* BUG #8 (visible): /about does not exist — clicking returns 404 */}
              <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
            </li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-white font-semibold mb-3">Support</p>
          <ul className="space-y-2">
            <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping Policy</Link></li>
            <li><Link href="/returns" className="hover:text-white transition-colors">Returns</Link></li>
            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 max-w-5xl mx-auto px-6 py-4 flex justify-between text-xs">
        <span>© {new Date().getFullYear()} TechStore Inc. All rights reserved.</span>
        <span>Built with Next.js</span>
      </div>
    </footer>
  )
}
