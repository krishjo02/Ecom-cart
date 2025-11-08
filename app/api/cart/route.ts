import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const items = db.getCartItems()
    const total = items.reduce((sum, item) => {
      const product = db.getProductById(item.productId)
      return sum + (product?.price || 0) * item.qty
    }, 0)

    return NextResponse.json({ items, total })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch cart" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { productId, qty } = await request.json()

    if (!productId || !qty || qty < 1) {
      return NextResponse.json({ error: "Invalid productId or quantity" }, { status: 400 })
    }

    db.addToCart(productId, qty)
    const items = db.getCartItems()

    return NextResponse.json({ items, success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to add to cart" }, { status: 500 })
  }
}
