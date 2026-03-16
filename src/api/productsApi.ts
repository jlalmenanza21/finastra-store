import type { Product } from '../types';
import { mockProducts } from '../mocks/products';

const MOCK_DELAY = 300;

export const getProducts = async (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockProducts), MOCK_DELAY);
  });
};
