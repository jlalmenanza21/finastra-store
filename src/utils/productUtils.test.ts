import type { Product } from '../types';
import { dedupeProducts, matchesProductSearch, sortProducts } from './productUtils';

const createProduct = (overrides: Partial<Product>): Product => ({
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
  ...overrides,
});

const products: Product[] = [
  createProduct({ id: 1 }),
  createProduct({ id: 2 }),
  createProduct({
    id: 3,
    title: 'Calvin Klein CK One',
    category: 'fragrances',
    price: 49.99,
    description: 'Classic citrus fragrance with a clean unisex profile.',
    brand: 'Calvin Klein',
    tags: ['fragrance', 'citrus'],
    sku: 'FRA-CK-ONE-003',
    images: ['https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp'],
    thumbnail:
      'https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp',
  }),
];

describe('productUtils', () => {
  it('removes duplicate products by title, price, and category', () => {
    expect(dedupeProducts(products)).toHaveLength(2);
  });

  it('matches fuzzy search across name, price, and category', () => {
    expect(matchesProductSearch(products[0], 'emlp')).toBe(true);
    expect(matchesProductSearch(products[0], '9.99')).toBe(true);
    expect(matchesProductSearch(products[1], 'beauty')).toBe(true);
    expect(matchesProductSearch(products[1], 'fragrance')).toBe(false);
  });

  it('sorts products by the requested field', () => {
    expect(sortProducts(products, 'price')[0].title).toBe('Essence Mascara Lash Princess');
    expect(sortProducts(products, 'category')[0].category).toBe('beauty');
    expect(sortProducts(products, 'name')[0].title).toBe('Calvin Klein CK One');
  });
});
