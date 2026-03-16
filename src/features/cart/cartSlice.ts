import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartState, Product } from '../../types';

const initialState: CartState = {
  items: [],
  discount: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find((item) => item.id === action.payload.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    updateQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
      const item = state.items.find((cartItem) => cartItem.id === action.payload.productId);

      if (item) {
        item.quantity = action.payload.quantity;
      }
    },

    setDiscount: (state, action: PayloadAction<number>) => {
      state.discount = action.payload;
    },

    clearCart: (state) => {
      state.items = [];
      state.discount = 0;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, setDiscount, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
