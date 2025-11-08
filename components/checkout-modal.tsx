"use client"

import type React from "react"

import { useState } from "react"
import { X, AlertCircle } from "lucide-react"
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

interface Receipt {
  orderId: string
  timestamp: string
  customer: { name: string; email: string }
  items: CartItem[]
  total: number
}

interface CheckoutModalProps {
  cart: CartItem[]
  products: Product[]
  onClose: () => void
  onSubmit: (customerInfo: { name: string; email: string }) => void
  receipt: Receipt | null
  onReceiptClose: () => void
}

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

const validateName = (name: string): boolean => {
  return name.trim().length >= 2
}

export default function CheckoutModal({
  cart,
  products,
  onClose,
  onSubmit,
  receipt,
  onReceiptClose,
}: CheckoutModalProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string }>({})

  const total = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId)
    return sum + (product?.price || 0) * item.qty
  }, 0)

  const handleNameChange = (value: string) => {
    setName(value)
    setFieldErrors((prev) => ({
      ...prev,
      name: value.trim().length > 0 && !validateName(value) ? "Name must be at least 2 characters" : undefined,
    }))
  }

  const handleEmailChange = (value: string) => {
    setEmail(value)
    setFieldErrors((prev) => ({
      ...prev,
      email: value.trim().length > 0 && !validateEmail(value) ? "Please enter a valid email address" : undefined,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    const errors: { name?: string; email?: string } = {}

    if (!name.trim()) {
      errors.name = "Name is required"
    } else if (!validateName(name)) {
      errors.name = "Name must be at least 2 characters"
    }

    if (!email.trim()) {
      errors.email = "Email is required"
    } else if (!validateEmail(email)) {
      errors.email = "Please enter a valid email address"
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      setError("Please fix the errors above")
      return
    }

    setLoading(true)
    try {
      onSubmit({ name, email })
    } catch (err) {
      setError("Checkout failed. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (receipt) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-card rounded-lg max-w-md w-full p-6 md:p-8 relative max-h-[90vh] overflow-y-auto">
          <button
            onClick={onReceiptClose}
            className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={20} />
          </button>

          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✓</span>
            </div>
            <h2 className="text-2xl font-bold">Order Confirmed!</h2>
            <p className="text-muted-foreground text-sm mt-1">Thank you for your purchase</p>
          </div>

          <div className="space-y-3 mb-6">
            <div className="bg-muted p-3 rounded">
              <p className="text-xs text-muted-foreground">Order ID</p>
              <p className="font-mono text-sm break-all">{receipt.orderId}</p>
            </div>

            <div className="bg-muted p-3 rounded">
              <p className="text-xs text-muted-foreground">Customer Name</p>
              <p className="font-semibold text-sm">{receipt.customer.name}</p>
            </div>

            <div className="bg-muted p-3 rounded">
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="text-sm break-all">{receipt.customer.email}</p>
            </div>

            <div className="bg-muted p-3 rounded">
              <p className="text-xs text-muted-foreground">Order Date</p>
              <p className="text-sm">{new Date(receipt.timestamp).toLocaleString()}</p>
            </div>

            <div className="border-t border-border pt-3 mt-3">
              <p className="text-xs text-muted-foreground mb-2">Order Items:</p>
              <div className="space-y-1 max-h-48 overflow-y-auto">
                {receipt.items.map((item) => {
                  const product = products.find((p) => p.id === item.productId)
                  if (!product) return null
                  return (
                    <div key={item.id} className="flex justify-between text-xs">
                      <span className="truncate flex-1">
                        {product.name} × {item.qty}
                      </span>
                      <span className="ml-2 font-semibold">${(product.price * item.qty).toFixed(2)}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="flex justify-between items-center text-base font-bold border-t border-border pt-3">
              <span>Total:</span>
              <span className="text-primary">${receipt.total.toFixed(2)}</span>
            </div>
          </div>

          <Button onClick={onReceiptClose} className="w-full bg-primary hover:bg-primary/90 text-white">
            Continue Shopping
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg max-w-md w-full p-6 md:p-8 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close checkout modal"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl font-bold mb-6">Checkout</h2>

        {error && (
          <div className="bg-destructive/10 border border-destructive/30 text-destructive px-3 py-3 rounded mb-4 flex items-start gap-2 text-sm">
            <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Full Name
              <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              className={`w-full px-3 py-2 border rounded bg-background focus:outline-none focus:ring-2 text-sm transition-colors ${
                fieldErrors.name ? "border-destructive focus:ring-destructive" : "border-border focus:ring-primary"
              }`}
              placeholder="John Doe"
              disabled={loading}
              required
            />
            {fieldErrors.name && (
              <p className="text-destructive text-xs mt-1 flex items-center gap-1">
                <span>•</span> {fieldErrors.name}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Email Address
              <span className="text-destructive">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => handleEmailChange(e.target.value)}
              className={`w-full px-3 py-2 border rounded bg-background focus:outline-none focus:ring-2 text-sm transition-colors ${
                fieldErrors.email ? "border-destructive focus:ring-destructive" : "border-border focus:ring-primary"
              }`}
              placeholder="john@example.com"
              disabled={loading}
              required
            />
            {fieldErrors.email && (
              <p className="text-destructive text-xs mt-1 flex items-center gap-1">
                <span>•</span> {fieldErrors.email}
              </p>
            )}
          </div>

          <div className="bg-muted p-3 rounded my-4">
            <div className="space-y-1">
              {cart.map((item) => {
                const product = products.find((p) => p.id === item.productId)
                if (!product) return null
                return (
                  <div key={item.id} className="flex justify-between text-xs">
                    <span className="truncate flex-1">
                      {product.name} × {item.qty}
                    </span>
                    <span className="ml-2">${(product.price * item.qty).toFixed(2)}</span>
                  </div>
                )
              })}
            </div>
            <div className="flex justify-between font-bold text-sm border-t border-border pt-2 mt-2">
              <span>Total:</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading || cart.length === 0 || Object.keys(fieldErrors).length > 0}
            className="w-full bg-primary hover:bg-primary/90 text-white disabled:opacity-50"
          >
            {loading ? "Processing..." : "Complete Order"}
          </Button>

          <Button
            type="button"
            onClick={onClose}
            variant="outline"
            className="w-full bg-transparent"
            disabled={loading}
          >
            Cancel
          </Button>
        </form>
      </div>
    </div>
  )
}
