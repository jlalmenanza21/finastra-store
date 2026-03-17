import cartReducer, {
  addToCart,
  applyPromoCode,
  clearCart,
  removeFromCart,
  updateQuantity,
} from './cartSlice';
import type { CartState, Product } from '../../types';

const product: Product = {
  id: 1,
  title: 'Essence Mascara Lash Princess',
  description: 'Popular mascara known for volumizing and lengthening effects.',
  category: 'beauty',
  price: 9.99,
  discountPercentage: 10.48,
  rating: 2.56,
  stock: 99,
  tags: ['beauty', 'mascara'],
  brand: 'Essence',
  sku: 'BEA-ESS-ESS-001',
  weight: 4,
  dimensions: {
    width: 15.14,
    height: 13.08,
    depth: 22.99,
  },
  warrantyInformation: '1 week warranty',
  shippingInformation: 'Ships in 3-5 business days',
  availabilityStatus: 'In Stock',
  reviews: [
    {
      rating: 3,
      comment: 'Would not recommend!',
      date: '2025-04-30T09:41:02.053Z',
      reviewerName: 'Eleanor Collins',
      reviewerEmail: 'eleanor.collins@x.dummyjson.com',
    },
  ],
  returnPolicy: 'No return policy',
  minimumOrderQuantity: 48,
  meta: {
    createdAt: '2025-04-30T09:41:02.053Z',
    updatedAt: '2025-04-30T09:41:02.053Z',
    barcode: '5784719087687',
    qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
  },
  images: ['https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp'],
  thumbnail:
    'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp',
  sizes: ['S', 'M', 'L'],
  colors: ['White', 'Black'],
};

const initialState: CartState = {
  items: [],
  promoCode: null,
  discountPercent: 0,
};

describe('cartSlice', () => {
  it('increments quantity for the same product variant', () => {
    const firstState = cartReducer(
      initialState,
      addToCart({ product, selectedSize: 'M', selectedColor: 'White' }),
    );
    const secondState = cartReducer(
      firstState,
      addToCart({ product, selectedSize: 'M', selectedColor: 'White' }),
    );

    expect(secondState.items).toHaveLength(1);
    expect(secondState.items[0].quantity).toBe(2);
  });

  it('keeps different variants as separate cart items', () => {
    const state = cartReducer(
      cartReducer(initialState, addToCart({ product, selectedSize: 'M', selectedColor: 'White' })),
      addToCart({ product, selectedSize: 'L', selectedColor: 'Black' }),
    );

    expect(state.items).toHaveLength(2);
  });

  it('updates quantity and removes item when quantity reaches zero', () => {
    const populatedState = cartReducer(
      initialState,
      addToCart({ product, selectedSize: 'M', selectedColor: 'White' }),
    );
    const updatedState = cartReducer(
      populatedState,
      updateQuantity({
        productId: 1,
        selectedSize: 'M',
        selectedColor: 'White',
        quantity: 3,
      }),
    );
    const clearedState = cartReducer(
      updatedState,
      updateQuantity({
        productId: 1,
        selectedSize: 'M',
        selectedColor: 'White',
        quantity: 0,
      }),
    );

    expect(updatedState.items[0].quantity).toBe(3);
    expect(clearedState.items).toHaveLength(0);
  });

  it('applies promo code and clears cart state after checkout reset', () => {
    const discountedState = cartReducer(initialState, applyPromoCode('SAVE10'));
    const finalState = cartReducer(
      cartReducer(
        discountedState,
        addToCart({ product, selectedSize: 'M', selectedColor: 'White' }),
      ),
      clearCart(),
    );

    expect(discountedState.promoCode).toBe('SAVE10');
    expect(discountedState.discountPercent).toBe(0.1);
    expect(finalState).toEqual(initialState);
  });

  it('removes a specific variant without touching the others', () => {
    const stateWithTwoVariants = cartReducer(
      cartReducer(initialState, addToCart({ product, selectedSize: 'M', selectedColor: 'White' })),
      addToCart({ product, selectedSize: 'L', selectedColor: 'Black' }),
    );
    const nextState = cartReducer(
      stateWithTwoVariants,
      removeFromCart({ productId: 1, selectedSize: 'M', selectedColor: 'White' }),
    );

    expect(nextState.items).toHaveLength(1);
    expect(nextState.items[0].selectedSize).toBe('L');
  });
});
