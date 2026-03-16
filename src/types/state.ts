import type { CartItem } from './cart';
import type { Product } from './product';

export interface ProductsState {
  items: Product[];
  loading: boolean;
  error: string | null;
}

export interface CartState {
  items: CartItem[];
  discount: number;
}
