"use client"

import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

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

interface CartSidebarProps {
  cart: CartItem[]
  products: Product[]
  onRemove: (itemId: number) => void
  onCheckout: () => void
}

export default function CartSidebar({ cart, products, onRemove, onCheckout }: CartSidebarProps) {
  const total = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId)
    return sum + (product?.price || 0) * item.qty
  }, 0)

  return (
    <div className="w-full lg:w-80 bg-card border border-border rounded-lg p-6 h-fit sticky top-20">
      <h2 className="text-xl font-bold mb-4">Shopping Cart</h2>

      {cart.length === 0 ? (
        <p className="text-muted-foreground text-center py-8">Your cart is empty</p>
      ) : (
        <>
          <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
            {cart.map((item) => {
              const product = products.find((p) => p.id === item.productId)
              if (!product) return null
              return (
                <div key={item.id} className="flex justify-between items-start pb-3 border-b border-border">
                  <div className="flex-1">
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.qty} × ${product.price.toFixed(2)}
                    </p>
                    <p className="text-sm font-semibold">${(product.price * item.qty).toFixed(2)}</p>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="text-muted-foreground hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              )
            })}
          </div>

          <div className="border-t border-border pt-4 mb-4">
            <div className="flex justify-between items-center text-lg font-bold mb-4">
              <span>Total:</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>

            <Button onClick={onCheckout} className="w-full bg-primary hover:bg-primary/90 text-white">
              Proceed to Checkout
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
