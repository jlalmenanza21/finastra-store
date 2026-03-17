import type { Product } from './product';

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface UpdateCartQuantityPayload {
  productId: number;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface AddToCartPayload {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity?: number;
}
