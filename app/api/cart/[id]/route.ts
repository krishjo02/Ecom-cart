import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const itemId = Number.parseInt(params.id)

    if (!itemId) {
      return NextResponse.json({ error: "Invalid item ID" }, { status: 400 })
    }

    db.removeFromCart(itemId)
    const items = db.getCartItems()

    return NextResponse.json({ items, success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to remove from cart" }, { status: 500 })
  }
}
