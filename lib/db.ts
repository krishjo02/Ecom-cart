// In-memory database for shopping cart and orders
// In production, this would use SQLite or another persistent database

interface CartItem {
  id: number
  productId: number
  qty: number
}

interface Product {
  id: number
  name: string
  price: number
  description: string
}

interface Order {
  orderId: string
  timestamp: string
  customer: { name: string; email: string }
  items: CartItem[]
  total: number
}

const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: "Wireless Headphones", price: 79.99, description: "Premium noise-cancelling wireless headphones" },
  { id: 2, name: "USB-C Cable", price: 12.99, description: "Durable USB-C charging and data cable" },
  { id: 3, name: "Phone Stand", price: 24.99, description: "Adjustable phone stand for desk" },
  { id: 4, name: "Bluetooth Speaker", price: 49.99, description: "Portable waterproof Bluetooth speaker" },
  { id: 5, name: "Screen Protector", price: 9.99, description: "Tempered glass screen protector" },
  { id: 6, name: "Phone Case", price: 19.99, description: "Protective phone case with shock absorption" },
  { id: 7, name: "Portable Charger", price: 34.99, description: "20000mAh portable power bank" },
  { id: 8, name: "Webcam", price: 59.99, description: "1080p HD webcam for streaming" },
]

let cart: CartItem[] = []
let cartItemIdCounter = 1
const orders: Order[] = []

export const db = {
  getProductById: (id: number): Product | undefined => {
    return MOCK_PRODUCTS.find((p) => p.id === id)
  },

  getCartItems: (): CartItem[] => {
    return cart
  },

  addToCart: (productId: number, qty: number): CartItem | null => {
    const product = MOCK_PRODUCTS.find((p) => p.id === productId)
    if (!product) return null

    // Check if item already in cart
    const existingItem = cart.find((item) => item.productId === productId)
    if (existingItem) {
      existingItem.qty += qty
    } else {
      cart.push({
        id: cartItemIdCounter++,
        productId,
        qty,
      })
    }

    return existingItem || cart[cart.length - 1]
  },

  removeFromCart: (itemId: number): boolean => {
    const index = cart.findIndex((item) => item.id === itemId)
    if (index === -1) return false
    cart.splice(index, 1)
    return true
  },

  clearCart: (): void => {
    cart = []
  },

  createOrder: (order: Order): void => {
    orders.push(order)
  },

  getOrders: (): Order[] => {
    return orders
  },
}
