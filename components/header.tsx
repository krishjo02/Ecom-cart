"use client"

import { ShoppingCart } from "lucide-react"

interface HeaderProps {
  cartCount: number
  onCartClick: () => void
  showCart?: boolean
}

export default function Header({ cartCount, onCartClick, showCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40">
      <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 py-3">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-transparent bg-gradient-to-br from-blue-500 to-pink-500 bg-clip-text font-bold text-lg">
                  EC
                </span>
              </div>
              <h1 className="text-3xl font-bold text-white">E-Comm Cart</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-end">
          <button
            onClick={onCartClick}
            className={`relative flex items-center gap-2 px-6 py-2 rounded-lg transition-all ${
              showCart ? "bg-purple-100 text-purple-700" : "hover:bg-purple-100 hover:text-purple-700"
            }`}
            aria-label="Toggle shopping cart"
          >
            <ShoppingCart size={20} />
            <span className="font-semibold">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gradient-to-br from-blue-500 to-pink-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-lg">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
