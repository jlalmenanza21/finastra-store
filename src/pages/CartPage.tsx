import { IonContent, IonPage } from '@ionic/react';
import { AppHeader } from '../components/AppHeader';
import { Cart } from '../components/Cart';
import { CheckoutSummary } from '../components/CheckoutSummary';
import type { CartItem, Receipt } from '../types';

interface CartPageProps {
  cartItemCount: number;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  total: number;
  promoCode: string | null;
  receipt: Receipt | null;
  onRemove: (item: CartItem) => void;
  onQuantityChange: (item: CartItem, quantity: number) => void;
  onApplyPromoCode: (code: string) => boolean;
  onCheckout: () => void;
}

export function CartPage({
  cartItemCount,
  items,
  subtotal,
  discountAmount,
  total,
  promoCode,
  receipt,
  onRemove,
  onQuantityChange,
  onApplyPromoCode,
  onCheckout,
}: CartPageProps) {
  return (
    <IonPage>
      <AppHeader title="Cart" cartItemCount={cartItemCount} />

      <IonContent className="ion-padding store-content">
        <main className="app-shell cart-page-shell">
          <Cart
            items={items}
            subtotal={subtotal}
            onRemove={onRemove}
            onQuantityChange={onQuantityChange}
          />
          <CheckoutSummary
            subtotal={subtotal}
            discountAmount={discountAmount}
            total={total}
            promoCode={promoCode}
            canCheckout={items.length > 0}
            onApplyPromoCode={onApplyPromoCode}
            onCheckout={onCheckout}
            receipt={receipt}
          />
        </main>
      </IonContent>
    </IonPage>
  );
}
