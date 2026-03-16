import { useEffect, useMemo, useState } from 'react';
import {
  IonApp,
  IonBadge,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonMenu,
  IonPage,
  IonTitle,
  IonToolbar,
  IonMenuToggle,
} from '@ionic/react';
import { cartOutline } from 'ionicons/icons';
import { useAppDispatch, useAppSelector } from './app/hooks';
import { getProductCategories } from './api/productsApi';
import { Cart } from './components/Cart';
import { CheckoutSummary } from './components/CheckoutSummary';
import { ProductList } from './components/ProductList';
import { SearchSortBar } from './components/SearchSortBar';
import './App.css';
import {
  addToCart,
  applyPromoCode,
  clearCart,
  removeFromCart,
  updateQuantity,
} from './features/cart/cartSlice';
import { fetchProducts } from './features/products/productsSlice';
import type { CartItem, ProductCategory, Receipt } from './types';
import { getCartSubtotal, getCartTotal, getDiscountAmount } from './utils/cartUtils';
import {
  dedupeProducts,
  matchesProductSearch,
  sortProducts,
  type ProductSortOption,
} from './utils/productUtils';

function App() {
  const dispatch = useAppDispatch();
  const {
    items,
    loading,
    error,
    page,
    pageSize,
    total: productTotal,
  } = useAppSelector((state) => state.products);
  const cart = useAppSelector((state) => state.cart);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<ProductSortOption>('name');
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [receipt, setReceipt] = useState<Receipt | null>(null);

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

  const subtotal = getCartSubtotal(cart.items);
  const discountAmount = getDiscountAmount(subtotal, cart.discountPercent);
  const checkoutTotal = getCartTotal(subtotal, cart.discountPercent);
  const totalPages = Math.max(1, Math.ceil(productTotal / pageSize));
  const cartItemCount = cart.items.reduce((count, item) => count + item.quantity, 0);

  const handleApplyPromoCode = (code: string) => {
    const normalizedCode = code.trim().toUpperCase();

    if (normalizedCode !== 'SAVE10') {
      return false;
    }

    dispatch(applyPromoCode(normalizedCode));
    return true;
  };

  const handleCheckout = () => {
    if (cart.items.length === 0) {
      return;
    }

    setReceipt({
      items: [...cart.items],
      promoCode: cart.promoCode,
      subtotal,
      discountAmount,
      total: checkoutTotal,
      purchasedAt: new Date().toISOString(),
    });
    dispatch(clearCart());
  };

  const handleRemove = (item: CartItem) => {
    dispatch(
      removeFromCart({
        productId: item.id,
        selectedSize: item.selectedSize,
        selectedColor: item.selectedColor,
      }),
    );
  };

  return (
    <IonApp>
      <IonMenu side="end" menuId="checkout-drawer" contentId="main-content" type="overlay">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Cart & Checkout</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent className="ion-padding drawer-content">
          <div className="drawer-layout">
            <Cart
              items={cart.items}
              subtotal={subtotal}
              onRemove={handleRemove}
              onQuantityChange={(item, quantity) =>
                dispatch(
                  updateQuantity({
                    productId: item.id,
                    selectedSize: item.selectedSize,
                    selectedColor: item.selectedColor,
                    quantity,
                  }),
                )
              }
            />

            <CheckoutSummary
              subtotal={subtotal}
              discountAmount={discountAmount}
              total={checkoutTotal}
              promoCode={cart.promoCode}
              canCheckout={cart.items.length > 0}
              onApplyPromoCode={handleApplyPromoCode}
              onCheckout={handleCheckout}
              receipt={receipt}
            />
          </div>
        </IonContent>
      </IonMenu>

      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar className="header-toolbar">
            <IonTitle>Finastra Exam Store</IonTitle>

            <IonButtons slot="end">
              <IonMenuToggle menu="checkout-drawer">
                <IonButton fill="clear">
                  <IonIcon icon={cartOutline} />
                  <IonBadge>{cartItemCount}</IonBadge>
                </IonButton>
              </IonMenuToggle>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding store-content">
          <main className="app-shell">
            <SearchSortBar
              query={query}
              sortBy={sortBy}
              categories={categories}
              selectedCategory={selectedCategory}
              onQueryChange={setQuery}
              onSortChange={setSortBy}
              onCategoryChange={setSelectedCategory}
            />

            {loading && <p>Loading products...</p>}
            {error && <p className="error-text">{error}</p>}

            {!loading && !error && (
              <>
                <ProductList
                  products={visibleProducts}
                  onAddToCart={(product, selectedSize, selectedColor) =>
                    dispatch(addToCart({ product, selectedSize, selectedColor }))
                  }
                />
                <section className="panel pagination-bar">
                  <button
                    type="button"
                    className="button-secondary"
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
                    Previous
                  </button>
                  <span>
                    Page {page} of {totalPages} | {productTotal} products
                  </span>
                  <button
                    type="button"
                    className="button-secondary"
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
                    Next
                  </button>
                </section>
              </>
            )}
          </main>
        </IonContent>
      </IonPage>
    </IonApp>
  );
}

export default App;
