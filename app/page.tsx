"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import ProductGrid from "@/components/product-grid"
import CartDropdown from "@/components/cart-dropdown"
import CartSidebar from "@/components/cart-sidebar"
import CheckoutModal from "@/components/checkout-modal"

export default function Home() {
  const [cart, setCart] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [showCheckout, setShowCheckout] = useState(false)
  const [receipt, setReceipt] = useState(null)
  const [showCart, setShowCart] = useState(false)

  // Fetch products on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products")
        if (!res.ok) throw new Error("Failed to fetch products")
        const data = await res.json()
        setProducts(data)
      } catch (err) {
        setError("Unable to load products. Please refresh the page.")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // Fetch cart on mount
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await fetch("/api/cart")
        if (!res.ok) throw new Error("Failed to fetch cart")
        const data = await res.json()
        setCart(data.items || [])
      } catch (err) {
        console.error("Failed to load cart:", err)
        // Don't show error for cart - it may be first visit
      }
    }

    fetchCart()
  }, [])

  const addToCart = async (productId, qty) => {
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, qty }),
      })
      if (!res.ok) throw new Error("Failed to add to cart")
      const data = await res.json()
      setCart(data.items || [])
    } catch (err) {
      setError("Could not add item to cart. Please try again.")
      console.error(err)
    }
  }

  const removeFromCart = async (itemId) => {
    try {
      const res = await fetch(`/api/cart/${itemId}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to remove from cart")
      const data = await res.json()
      setCart(data.items || [])
    } catch (err) {
      setError("Could not remove item from cart. Please try again.")
      console.error(err)
    }
  }

  const handleCheckout = async (customerInfo) => {
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cartItems: cart,
          customer: customerInfo,
        }),
      })
      if (!res.ok) throw new Error("Checkout failed")
      const data = await res.json()
      setReceipt(data)
      setCart([])
      setShowCheckout(false)
    } catch (err) {
      setError("Checkout failed. Please try again or contact support.")
      console.error(err)
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header
        cartCount={cart.length}
        onCartClick={() => {
          setShowCart(!showCart)
        }}
        showCart={showCart}
      />

      {error && (
        <div className="bg-destructive/10 border-b border-destructive/30 text-destructive px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <span>{error}</span>
            <button
              onClick={() => setError("")}
              className="font-semibold hover:underline transition-colors text-sm flex-shrink-0"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <div className="relative">
        {showCart && (
          <CartDropdown
            cart={cart}
            products={products}
            onRemove={removeFromCart}
            onCheckout={() => {
              setShowCheckout(true)
              setShowCart(false)
            }}
            onClose={() => setShowCart(false)}
          />
        )}

        <div className="flex flex-col lg:flex-row gap-6 p-4 lg:p-8 max-w-7xl mx-auto">
          <div className="flex-1">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  </div>
                  <p className="text-muted-foreground">Loading products...</p>
                </div>
              </div>
            ) : (
              <ProductGrid products={products} onAddToCart={addToCart} />
            )}
          </div>

          {/* Desktop Cart Sidebar */}
          <div className="hidden lg:block">
            <CartSidebar
              cart={cart}
              products={products}
              onRemove={removeFromCart}
              onCheckout={() => setShowCheckout(true)}
            />
          </div>
        </div>
      </div>

      {showCheckout && (
        <CheckoutModal
          cart={cart}
          products={products}
          onClose={() => setShowCheckout(false)}
          onSubmit={handleCheckout}
          receipt={receipt}
          onReceiptClose={() => {
            setReceipt(null)
            setShowCart(false)
          }}
        />
      )}
    </main>
  )
}
