export interface Product {
  id: string | number;
  title: string;
  price: string; // e.g. "45000 ETB"
  category: string;
  status: 'New' | 'Used';
  description: string;
  specs: Record<string, string>;
  image: string;
  images?: string[];
  phone?: string;
  rating?: number;
  reviewsCount?: number;
  isCustom?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderDetails {
  fullName: string;
  phone: string;
  telegramUsername?: string;
  deliveryAddress: string;
  notes?: string;
}
