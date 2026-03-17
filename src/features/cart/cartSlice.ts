import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AddToCartPayload, CartState, UpdateCartQuantityPayload } from '../../types';
import { getCartItemKey, PROMO_CODE, PROMO_DISCOUNT_PERCENT } from '../../utils/cartUtils';

const initialState: CartState = {
  items: [],
  promoCode: null,
  discountPercent: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<AddToCartPayload>) => {
      const { product, selectedSize, selectedColor, quantity = 1 } = action.payload;
      const existingItem = state.items.find(
        (item) =>
          getCartItemKey({
            productId: item.id,
            selectedSize: item.selectedSize,
            selectedColor: item.selectedColor,
          }) ===
          getCartItemKey({
            productId: product.id,
            selectedSize,
            selectedColor,
          }),
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({
          ...product,
          quantity,
          selectedSize,
          selectedColor,
        });
      }
    },

    removeFromCart: (
      state,
      action: PayloadAction<{ productId: number; selectedSize: string; selectedColor: string }>,
    ) => {
      state.items = state.items.filter(
        (item) =>
          getCartItemKey({
            productId: item.id,
            selectedSize: item.selectedSize,
            selectedColor: item.selectedColor,
          }) !== getCartItemKey(action.payload),
      );
    },

    updateQuantity: (state, action: PayloadAction<UpdateCartQuantityPayload>) => {
      const item = state.items.find(
        (cartItem) =>
          getCartItemKey({
            productId: cartItem.id,
            selectedSize: cartItem.selectedSize,
            selectedColor: cartItem.selectedColor,
          }) === getCartItemKey(action.payload),
      );

      if (item) {
        if (action.payload.quantity <= 0) {
          state.items = state.items.filter(
            (cartItem) =>
              getCartItemKey({
                productId: cartItem.id,
                selectedSize: cartItem.selectedSize,
                selectedColor: cartItem.selectedColor,
              }) !== getCartItemKey(action.payload),
          );
          return;
        }

        item.quantity = action.payload.quantity;
      }
    },

    applyPromoCode: (state, action: PayloadAction<string>) => {
      if (action.payload.trim().toUpperCase() === PROMO_CODE) {
        state.promoCode = PROMO_CODE;
        state.discountPercent = PROMO_DISCOUNT_PERCENT;
      }
    },

    clearPromoCode: (state) => {
      state.promoCode = null;
      state.discountPercent = 0;
    },

    clearCart: (state) => {
      state.items = [];
      state.promoCode = null;
      state.discountPercent = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  applyPromoCode,
  clearPromoCode,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
