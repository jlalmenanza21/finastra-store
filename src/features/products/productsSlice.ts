import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Product, ProductsState } from '../../types';
import { getProducts, type PaginatedProductsResponse } from '../../api/productsApi';

const initialState: ProductsState = {
  items: [],
  loading: false,
  error: null,
  page: 1,
  pageSize: 12,
  total: 0,
  selectedCategory: null,
};

type FetchProductsArgs = {
  page?: number;
  pageSize?: number;
  category?: string;
};

const normalizeProduct = (product: Product & { thumbnail?: string }): Product => ({
  ...product,
  image: product.image ?? product.thumbnail,
  sizes: product.sizes,
  colors: product.colors,
});

export const fetchProducts = createAsyncThunk<
  {
    items: Product[];
    total: number;
    page: number;
    pageSize: number;
    category: string | null;
  },
  FetchProductsArgs | undefined
>('products/fetchProducts', async (args) => {
  const page = args?.page ?? 1;
  const pageSize = args?.pageSize ?? 12;
  const category = args?.category;
  const response: PaginatedProductsResponse = await getProducts(page, pageSize, category);

  return {
    items: response.products.map((product) => normalizeProduct(product)),
    total: response.total,
    page,
    pageSize,
    category: category ?? null,
  };
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.pageSize = action.payload.pageSize;
        state.selectedCategory = action.payload.category;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to fetch products';
      });
  },
});

export default productsSlice.reducer;
