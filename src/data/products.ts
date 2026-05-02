export interface Product {
  id: number;
  title: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    title: "Wireless Bluetooth Headphones",
    price: 29.99,
    rating: 4.5,
    reviews: 2341,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    category: "Electronics",
    description: "Premium wireless headphones with deep bass, 20-hour battery life, and comfortable over-ear design. Perfect for music, calls, and gaming.",
  },
  {
    id: 2,
    title: "Smart Fitness Watch",
    price: 49.99,
    rating: 4.3,
    reviews: 1856,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    category: "Electronics",
    description: "Track your steps, heart rate, sleep, and more. Water-resistant with a bright touchscreen display and 7-day battery life.",
  },
  {
    id: 3,
    title: "Portable Laptop Stand",
    price: 19.99,
    rating: 4.7,
    reviews: 3420,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop",
    category: "Accessories",
    description: "Adjustable aluminum laptop stand for better ergonomics. Foldable, lightweight, and compatible with all laptops up to 17 inches.",
  },
  {
    id: 4,
    title: "USB-C Hub 7-in-1",
    price: 34.99,
    rating: 4.4,
    reviews: 1298,
    image: "https://images.unsplash.com/photo-1625723043702-2f6b42e77153?w=400&h=400&fit=crop",
    category: "Electronics",
    description: "Expand your connectivity with HDMI, USB 3.0, SD card reader, and 100W power delivery. Compact and travel-friendly design.",
  },
  {
    id: 5,
    title: "Mechanical Gaming Keyboard",
    price: 59.99,
    rating: 4.6,
    reviews: 987,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&h=400&fit=crop",
    category: "Gaming",
    description: "RGB backlit mechanical keyboard with blue switches. Anti-ghosting, programmable keys, and durable metal frame for serious gamers.",
  },
  {
    id: 6,
    title: "Wireless Mouse Pro",
    price: 24.99,
    rating: 4.2,
    reviews: 4521,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
    category: "Accessories",
    description: "Ergonomic wireless mouse with adjustable DPI, silent clicks, and 2-year battery life. Works on any surface.",
  },
  {
    id: 7,
    title: "Noise Cancelling Earbuds",
    price: 39.99,
    rating: 4.5,
    reviews: 3102,
    image: "https://images.unsplash.com/photo-1572569028738-411a196cb27c?w=400&h=400&fit=crop",
    category: "Electronics",
    description: "True wireless earbuds with active noise cancellation, touch controls, and 30 hours total playtime with the charging case.",
  },
  {
    id: 8,
    title: "4K Webcam with Mic",
    price: 44.99,
    rating: 4.4,
    reviews: 765,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b91add1?w=400&h=400&fit=crop",
    category: "Electronics",
    description: "Crystal clear 4K video for streaming and video calls. Built-in stereo microphones, auto-focus, and wide-angle lens.",
  },
];
