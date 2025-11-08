"use client"

import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useRef } from "react"

interface CartItem {
  id: number
  productId: number
  qty: number
}

interface Product {
  id: number
  name: string
  price: number
}

interface CartDropdownProps {
  cart: CartItem[]
  products: Product[]
  onRemove: (itemId: number) => void
  onCheckout: () => void
  onClose: () => void
}

export default function CartDropdown({ cart, products, onRemove, onCheckout, onClose }: CartDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [onClose])

  const total = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId)
    return sum + (product?.price || 0) * item.qty
  }, 0)

  return (
    <div
      ref={dropdownRef}
      className="fixed top-16 right-4 lg:hidden bg-card border border-border rounded-lg shadow-lg z-50 w-80 max-h-96"
    >
      <div className="p-4">
        <h2 className="text-lg font-bold mb-4">Shopping Cart</h2>

        {cart.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">Your cart is empty</p>
        ) : (
          <>
            <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
              {cart.map((item) => {
                const product = products.find((p) => p.id === item.productId)
                if (!product) return null
                return (
                  <div key={item.id} className="flex justify-between items-start pb-3 border-b border-border">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{product.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.qty} × ${product.price.toFixed(2)}
                      </p>
                      <p className="text-xs font-semibold">${(product.price * item.qty).toFixed(2)}</p>
                    </div>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-muted-foreground hover:text-red-500 transition-colors"
                      aria-label="Remove item from cart"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )
              })}
            </div>

            <div className="border-t border-border pt-3">
              <div className="flex justify-between items-center font-bold mb-3">
                <span>Total:</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>

              <Button onClick={onCheckout} className="w-full bg-primary hover:bg-primary/90 text-white text-sm">
                Checkout
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
