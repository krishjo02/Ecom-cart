import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const { cartItems, customer } = await request.json()

    if (!customer?.name || !customer?.email) {
      return NextResponse.json({ error: "Customer name and email are required" }, { status: 400 })
    }

    if (!cartItems || cartItems.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 })
    }

    const total = cartItems.reduce((sum, item) => {
      const product = db.getProductById(item.productId)
      return sum + (product?.price || 0) * item.qty
    }, 0)

    const orderId = `ORD-${Date.now()}`
    const timestamp = new Date().toISOString()

    // Store order in database
    db.createOrder({
      orderId,
      timestamp,
      customer,
      items: cartItems,
      total,
    })

    // Clear cart
    db.clearCart()

    return NextResponse.json({
      orderId,
      timestamp,
      customer,
      items: cartItems,
      total,
    })
  } catch (error) {
    console.error("Checkout error:", error)
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 })
  }
}
