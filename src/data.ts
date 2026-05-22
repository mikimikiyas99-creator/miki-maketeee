import { Product } from "./types";

export const CATEGORIES = ["All", "Phones", "Laptops", "Shoes", "Accessories"];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    title: "iPhone 13 Pro",
    price: "45000 ETB",
    category: "Phones",
    status: "Used",
    description: "Powerful Apple smartphone with cinematic camera quality, superb OLED Super Retina XDR display, and outstanding battery life.",
    specs: {
      storage: "128GB",
      ram: "4GB",
      battery: "3240 mAh",
      display: "6.1 inch OLED",
    },
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800",
      "https://images.unsplash.com/photo-1510557800760-13522429df62?q=80&w=800",
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=800"
    ],
    phone: "+251911445566",
    rating: 4.8,
    reviewsCount: 142,
  },
  {
    id: 2,
    title: "Gaming Laptop RTX 3060",
    price: "85000 ETB",
    category: "Laptops",
    status: "Used",
    description: "High performance powerhouse laptop designed for smooth gaming, 3D rendering, and professional video editing.",
    specs: {
      cpu: "Intel i7",
      ram: "16GB",
      storage: "512GB SSD",
      gpu: "RTX 3060",
    },
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800",
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800",
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=800"
    ],
    phone: "+251912445566",
    rating: 4.6,
    reviewsCount: 89,
  },
  {
    id: 3,
    title: "Nike Air Jordan Max",
    price: "6500 ETB",
    category: "Shoes",
    status: "New",
    description: "Iconic comfort paired with legendary street style. Built with mesh and premium leather for unmatched breathability.",
    specs: {
      brand: "Nike",
      size: "42",
      color: "Black / Red",
      material: "Mesh",
    },
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800"
    ],
    phone: "+251913445566",
    rating: 4.9,
    reviewsCount: 231,
  },
  {
    id: 4,
    title: "MacBook Pro 14\"",
    price: "120000 ETB",
    category: "Laptops",
    status: "New",
    description: "Supercharged by the M2 Pro chip. Stunning Liquid Retina XDR display, extreme battery life, and pro ports.",
    specs: {
      cpu: "M2 Chip",
      ram: "16GB",
      storage: "1TB SSD",
      display: "14 inch Retina",
    },
    image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?q=80&w=800",
      "https://images.unsplash.com/photo-1504707748692-419802cf939d?q=80&w=800"
    ],
    phone: "+251914445566",
    rating: 4.9,
    reviewsCount: 118,
  },
];

export function parsePrice(priceStr: string): number {
  const cleanStr = priceStr.toLowerCase().replace(/etb/g, "").replace(/[^0-9]/g, "").trim();
  const parsed = parseInt(cleanStr, 10);
  return isNaN(parsed) ? 0 : parsed;
}

export function formatPrice(amount: number): string {
  return `${amount.toLocaleString()} ETB`;
}
