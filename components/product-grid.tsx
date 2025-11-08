"use client"

import ProductCard from "./product-card"

interface Product {
  id: number
  name: string
  price: number
  description: string
  image?: string
}

interface ProductGridProps {
  products: Product[]
  onAddToCart: (productId: number, qty: number) => void
}

export default function ProductGrid({ products, onAddToCart }: ProductGridProps) {
  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
      <p className="text-muted-foreground mb-8">Browse our selection of quality items</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  )
}
