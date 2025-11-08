import { NextResponse } from "next/server"

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    description: "Premium noise-cancelling wireless headphones",
    image:
      "https://www.bhphotovideo.com/images/images2000x2000/sony_wh1000xm2_n_1000x_wireless_noise_canceling_headphones_1360722.jpg",
  },
  {
    id: 2,
    name: "USB-C Cable",
    price: 12.99,
    description: "Durable USB-C charging and data cable",
    image:
      "https://th.bing.com/th/id/R.a71c669347abcc9996f11a247212d68e?rik=3OUadkI5eM%2blIQ&riu=http%3a%2f%2fwww.xinhongya.cn%2fen%2fPIC%2f202133011388734.jpg&ehk=f8ox26Jp%2f7tIxczWfW56I8AFVCyvQuoWbuo0wNlDYlE%3d&risl=&pid=ImgRaw&r=0",
  },
  {
    id: 3,
    name: "Phone Stand",
    price: 24.99,
    description: "Adjustable phone stand for desk",
    image: "https://m.media-amazon.com/images/I/61dpRC+gl3L._AC_SL1500_.jpg",
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 49.99,
    description: "Portable waterproof Bluetooth speaker",
    image:
      "https://i5.walmartimages.com/seo/Portable-Bluetooth-Speaker-Wireless-Speaker-Loud-Stereo-Deep-Bass-Sound-Outdoor-Speakers-Bluetooth-5-0-6H-Playtime-66ft-Bluetooth-Range-Dual-Pairing_d351cf16-07aa-49a0-ad8d-af1f63f66db4.118e91f62e8191c2c749bfb31701e2d5.jpeg",
  },
  {
    id: 5,
    name: "Screen Protector",
    price: 9.99,
    description: "Tempered glass screen protector",
    image: "https://m.media-amazon.com/images/I/71J8c2lLv-L._AC_SL1500_.jpg",
  },
  {
    id: 6,
    name: "Phone Case",
    price: 19.99,
    description: "Protective phone case with shock absorption",
    image: "https://tse1.mm.bing.net/th/id/OIP.HJ7qz8L6xB0oLpOncmBdSwHaHa?w=480&h=480&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 7,
    name: "Portable Charger",
    price: 34.99,
    description: "20000mAh portable power bank",
    image: "/portable-charger-power-bank.jpg",
  },
  {
    id: 8,
    name: "Webcam",
    price: 59.99,
    description: "1080p HD webcam for streaming",
    image: "/hd-webcam-streaming.jpg",
  },
]

export async function GET() {
  try {
    return NextResponse.json(MOCK_PRODUCTS)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}
