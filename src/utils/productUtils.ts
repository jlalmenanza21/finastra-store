import type { Product } from '../types';

export type ProductSortOption = 'name' | 'price' | 'category';

const normalize = (value: string) => value.trim().toLowerCase();

const isSubsequence = (text: string, query: string) => {
  let queryIndex = 0;

  for (const character of text) {
    if (character === query[queryIndex]) {
      queryIndex += 1;
    }

    if (queryIndex === query.length) {
      return true;
    }
  }

  return false;
};
//remove duplicate products
export const dedupeProducts = (products: Product[]) => {
  const seen = new Set<string>();

  return products.filter((product) => {
    const key = `${normalize(product.title)}|${product.price}|${normalize(product.category)}`;

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
};

export const matchesProductSearch = (product: Product, query: string) => {
  const normalizedQuery = normalize(query);

  if (!normalizedQuery) {
    return true;
  }

  const haystack = normalize(`${product.title} ${product.price} ${product.category}`);

  return haystack.includes(normalizedQuery) || isSubsequence(haystack, normalizedQuery);
};

export const sortProducts = (products: Product[], sortBy: ProductSortOption) => {
  return [...products].sort((left, right) => {
    switch (sortBy) {
      case 'price':
        return left.price - right.price;
      case 'category':
        return left.category.localeCompare(right.category);
      case 'name':
      default:
        return left.title.localeCompare(right.title);
    }
  });
};
