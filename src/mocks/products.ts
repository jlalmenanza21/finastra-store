import type { Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Classic White T-Shirt',
    price: 19.99,
    category: 'tops',
    description: 'A simple and comfortable white t-shirt.',
    sizes: ['S', 'M', 'L'],
    colors: ['White', 'Black'],
  },
  {
    id: 2,
    title: 'Blue Denim Jacket',
    price: 59.99,
    category: 'outerwear',
    description: 'Stylish denim jacket for casual wear.',
    sizes: ['M', 'L', 'XL'],
    colors: ['Blue', 'Stone'],
  },
  {
    id: 3,
    title: 'Black Slim Jeans',
    price: 44.99,
    category: 'bottoms',
    description: 'Slim fit black jeans for everyday style.',
    sizes: ['30', '32', '34'],
    colors: ['Black', 'Charcoal'],
  },
  {
    id: 4,
    title: 'Grey Hoodie',
    price: 39.99,
    category: 'tops',
    description: 'Soft hoodie perfect for cooler weather.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Grey', 'Olive'],
  },
  {
    id: 5,
    title: 'Classic White T-Shirt',
    price: 19.99,
    category: 'tops',
    description: 'Duplicate product entry to exercise deduplication.',
    sizes: ['S', 'M', 'L'],
    colors: ['White', 'Black'],
  },
];
