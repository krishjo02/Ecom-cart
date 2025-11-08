"use client"

import { useState } from "react"
import Image from "next/image"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Product {
  id: number
  name: string
  price: number
  description: string
  image?: string
}

interface ProductCardProps {
  product: Product
  onAddToCart: (productId: number, qty: number) => void
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [qty, setQty] = useState(1)
  const [isAdding, setIsAdding] = useState(false)

  const minQty = 1
  const maxQty = 99

  const handleDecrement = () => {
    setQty((prev) => Math.max(minQty, prev - 1))
  }

  const handleIncrement = () => {
    setQty((prev) => Math.min(maxQty, prev + 1))
  }

  const handleClick = async () => {
    setIsAdding(true)
    await new Promise((resolve) => setTimeout(resolve, 300))
    onAddToCart(product.id, qty)
    setQty(1)
    setIsAdding(false)
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow h-full flex flex-col">
      <div className="w-full aspect-square bg-muted overflow-hidden relative">
        {product.image ? (
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.src = "/diverse-products-still-life.png"
            }}
          />
        ) : (
          <div className="flex items-center justify-center h-full bg-gradient-to-br from-primary/10 via-primary/5 to-background">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl font-bold text-primary">{product.name.charAt(0)}</span>
              </div>
              <p className="text-xs text-muted-foreground">{product.name.split(" ").pop()}</p>
            </div>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-base mb-1 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">{product.description}</p>

        {/* Price and Quantity */}
        <div className="flex items-center justify-between mb-4 gap-2 flex-wrap">
          <span className="text-xl font-bold text-primary">${product.price.toFixed(2)}</span>
          <div className="flex items-center border border-border rounded">
            <button
              onClick={handleDecrement}
              className="px-2 py-1 hover:bg-muted transition-colors disabled:opacity-50"
              disabled={qty <= minQty}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="px-2 py-1 text-sm font-medium min-w-8 text-center">{qty}</span>
            <button
              onClick={handleIncrement}
              className="px-2 py-1 hover:bg-muted transition-colors disabled:opacity-50"
              disabled={qty >= maxQty}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>

        {/* Add to Cart Button */}
        <Button
          onClick={handleClick}
          disabled={isAdding}
          className="w-full bg-primary hover:bg-primary/90 text-white disabled:opacity-50 transition-opacity"
        >
          <ShoppingCart size={16} className="mr-2" />
          {isAdding ? "Adding..." : "Add to Cart"}
        </Button>
      </div>
    </div>
  )
}
