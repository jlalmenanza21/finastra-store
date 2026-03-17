import type { CartItem } from '../types';

export const PROMO_CODE = 'SAVE10';
export const PROMO_DISCOUNT_PERCENT = 0.1;

export const getCartItemKey = ({
  productId,
  selectedSize,
  selectedColor,
}: {
  productId: number;
  selectedSize: string;
  selectedColor: string;
}) => `${productId}-${selectedSize}-${selectedColor}`;

export const getCartSubtotal = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const getDiscountAmount = (subtotal: number, discountPercent: number) =>
  subtotal * discountPercent;

export const getCartTotal = (subtotal: number, discountPercent: number) =>
  subtotal - getDiscountAmount(subtotal, discountPercent);

export const formatCurrency = (value: number) => `$${value.toFixed(2)}`;
