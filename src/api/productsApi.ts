import type { Product, ProductCategory } from '../types';

const API_URL = 'https://dummyjson.com/products';

export type PaginatedProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export const getProductCategories = async (): Promise<ProductCategory[]> => {
  const res = await fetch(`${API_URL}/categories`);

  if (!res.ok) {
    throw new Error(`Failed to fetch categories: ${res.status}`);
  }

  return res.json();
};

export const getProducts = async (
  page = 1,
  pageSize = 12,
  category?: string,
): Promise<PaginatedProductsResponse> => {
  const skip = (page - 1) * pageSize;
  const baseUrl = category ? `${API_URL}/category/${category}` : API_URL;

  const res = await fetch(`${baseUrl}?limit=${pageSize}&skip=${skip}`);

  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status}`);
  }

  return res.json();
};

export const getProductById = async (productId: number): Promise<Product> => {
  const res = await fetch(`${API_URL}/${productId}`);

  if (!res.ok) {
    throw new Error(`Failed to fetch product: ${res.status}`);
  }

  return res.json();
};
