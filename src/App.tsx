import {
  IonApp,
  IonBadge,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { cartOutline, storefrontOutline } from 'ionicons/icons';
import { Redirect, Route } from 'react-router-dom';
import './App.css';
import { useAppDispatch, useAppSelector } from './app/hooks';
import {
  clearCart,
  removeFromCart,
  updateQuantity,
  applyPromoCode,
} from './features/cart/cartSlice';
import type { CartItem, Receipt } from './types';
import { CartPage } from './pages/CartPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { StorePage } from './pages/StorePage';
import { getCartSubtotal, getCartTotal, getDiscountAmount } from './utils/cartUtils';
import { useState } from 'react';

function App() {
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.cart);
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const subtotal = getCartSubtotal(cart.items);
  const discountAmount = getDiscountAmount(subtotal, cart.discountPercent);
  const checkoutTotal = getCartTotal(subtotal, cart.discountPercent);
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
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet id="main-tabs">
            <Route exact path="/shop">
              <StorePage cartItemCount={cartItemCount} />
            </Route>
            <Route exact path="/shop/:productId">
              <ProductDetailsPage cartItemCount={cartItemCount} />
            </Route>
            <Route exact path="/categories">
              <CategoriesPage cartItemCount={cartItemCount} />
            </Route>
            <Route exact path="/cart">
              <CartPage
                cartItemCount={cartItemCount}
                items={cart.items}
                subtotal={subtotal}
                discountAmount={discountAmount}
                total={checkoutTotal}
                promoCode={cart.promoCode}
                receipt={receipt}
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
                onApplyPromoCode={handleApplyPromoCode}
                onCheckout={handleCheckout}
              />
            </Route>
            <Route exact path="/">
              <Redirect to="/shop" />
            </Route>
          </IonRouterOutlet>

          <IonTabBar slot="bottom" className="app-tabbar">
            <IonTabButton tab="shop" href="/shop">
              <IonIcon icon={storefrontOutline} />
              <IonLabel>Shop</IonLabel>
            </IonTabButton>
            {/* Feels No need */}
            {/* <IonTabButton tab="categories" href="/categories">
              <IonIcon icon={gridOutline} />
              <IonLabel>Categories</IonLabel>
            </IonTabButton> */}
            <IonTabButton tab="cart" href="/cart">
              <div className="app-tabbar__cart-icon">
                <IonIcon icon={cartOutline} />
                {cartItemCount > 0 && (
                  <IonBadge className="app-tabbar__cart-badge">{cartItemCount}</IonBadge>
                )}
              </div>
              <IonLabel>Cart</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </IonApp>
  );
}

export default App;
