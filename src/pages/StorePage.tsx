import { useEffect, useMemo, useState } from 'react';
import {
  IonButton,
  IonContent,
  IonIcon,
  IonPage,
  IonRefresher,
  IonRefresherContent,
  IonText,
} from '@ionic/react';
import { chevronBackOutline, chevronForwardOutline } from 'ionicons/icons';
import { useHistory, useLocation } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { ProductList } from '../components/ProductList';
import { SearchSortBar } from '../components/SearchSortBar';
import { getProductCategories } from '../api/productsApi';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { addToCart } from '../features/cart/cartSlice';
import { fetchProducts } from '../features/products/productsSlice';
import type { ProductCategory } from '../types';
import {
  dedupeProducts,
  matchesProductSearch,
  sortProducts,
  type ProductSortOption,
} from '../utils/productUtils';

interface StorePageProps {
  cartItemCount: number;
}

export function StorePage({ cartItemCount }: StorePageProps) {
  const dispatch = useAppDispatch();
  const history = useHistory();
  const location = useLocation();
  const {
    items,
    loading,
    error,
    page,
    pageSize,
    total: productTotal,
  } = useAppSelector((state) => state.products);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<ProductSortOption>('name');
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const selectedCategory = new URLSearchParams(location.search).get('category') ?? '';

  useEffect(() => {
    void getProductCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    dispatch(fetchProducts({ page: 1, pageSize, category: selectedCategory || undefined }));
  }, [dispatch, pageSize, selectedCategory]);

  const visibleProducts = useMemo(() => {
    const uniqueProducts = dedupeProducts(items);
    const filteredProducts = uniqueProducts.filter((product) =>
      matchesProductSearch(product, query),
    );
    return sortProducts(filteredProducts, sortBy);
  }, [items, query, sortBy]);

  const totalPages = Math.max(1, Math.ceil(productTotal / pageSize));

  const handleRefresh = async (event: CustomEvent) => {
    await dispatch(fetchProducts({ page: 1, pageSize, category: selectedCategory || undefined }));
    event.detail.complete();
  };

  return (
    <IonPage>
      <AppHeader title="Finastra Exam Store" cartItemCount={cartItemCount} />

      <IonContent className="ion-padding store-content">
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent />
        </IonRefresher>

        <main className="app-shell">
          <SearchSortBar
            query={query}
            sortBy={sortBy}
            categories={categories}
            selectedCategory={selectedCategory}
            onQueryChange={setQuery}
            onSortChange={setSortBy}
            onCategoryChange={(value) => {
              history.replace(value ? `/shop?category=${value}` : '/shop');
            }}
          />

          {loading && <IonText color="medium">Loading products...</IonText>}
          {error && <p className="error-text">{error}</p>}

          {!loading && !error && (
            <>
              <ProductList
                products={visibleProducts}
                onAddToCart={(product, selectedSize, selectedColor) =>
                  dispatch(addToCart({ product, selectedSize, selectedColor }))
                }
              />
              <section className="pagination-bar">
                <IonButton
                  className="pagination-bar__button"
                  fill="clear"
                  aria-label="Previous page"
                  disabled={page <= 1 || loading}
                  onClick={() =>
                    dispatch(
                      fetchProducts({
                        page: page - 1,
                        pageSize,
                        category: selectedCategory || undefined,
                      }),
                    )
                  }
                >
                  <IonIcon icon={chevronBackOutline} slot="icon-only" />
                </IonButton>
                <div className="pagination-bar__summary">
                  <strong>
                    Page {page} of {totalPages}
                  </strong>
                  <IonText color="medium">{productTotal} products total</IonText>
                </div>
                <IonButton
                  className="pagination-bar__button"
                  fill="clear"
                  aria-label="Next page"
                  disabled={page >= totalPages || loading}
                  onClick={() =>
                    dispatch(
                      fetchProducts({
                        page: page + 1,
                        pageSize,
                        category: selectedCategory || undefined,
                      }),
                    )
                  }
                >
                  <IonIcon icon={chevronForwardOutline} slot="icon-only" />
                </IonButton>
              </section>
            </>
          )}
        </main>
      </IonContent>
    </IonPage>
  );
}
