import type { Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Classic White T-Shirt',
    price: 19.99,
    category: 'tops',
    image: '/images/white-shirt.png',
    description: 'A simple and comfortable white t-shirt.',
  },
  {
    id: 2,
    title: 'Blue Denim Jacket',
    price: 59.99,
    category: 'outerwear',
    image: '/images/denim-jacket.png',
    description: 'Stylish denim jacket for casual wear.',
  },
  {
    id: 3,
    title: 'Black Slim Jeans',
    price: 44.99,
    category: 'bottoms',
    image: '/images/black-jeans.png',
    description: 'Slim fit black jeans for everyday style.',
  },
  {
    id: 4,
    title: 'Grey Hoodie',
    price: 39.99,
    category: 'tops',
    image: '/images/grey-hoodie.png',
    description: 'Soft hoodie perfect for cooler weather.',
  },
];
