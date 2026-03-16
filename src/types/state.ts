import type { CartItem } from './cart';
import type { Product } from './product';

export interface ProductsState {
  items: Product[];
  loading: boolean;
  error: string | null;
  page: number;
  pageSize: number;
  total: number;
  selectedCategory: string | null;
}

export interface CartState {
  items: CartItem[];
  promoCode: string | null;
  discountPercent: number;
}

export interface Receipt {
  items: CartItem[];
  promoCode: string | null;
  subtotal: number;
  discountAmount: number;
  total: number;
  purchasedAt: string;
}
