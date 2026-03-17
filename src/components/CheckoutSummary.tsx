import { useState } from 'react';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonText,
} from '@ionic/react';
import type { Receipt } from '../types';
import { formatCurrency, PROMO_CODE } from '../utils/cartUtils';

interface CheckoutSummaryProps {
  subtotal: number;
  discountAmount: number;
  total: number;
  promoCode: string | null;
  canCheckout: boolean;
  onApplyPromoCode: (code: string) => boolean;
  onCheckout: () => void;
  receipt: Receipt | null;
}

export function CheckoutSummary({
  subtotal,
  discountAmount,
  total,
  promoCode,
  canCheckout,
  onApplyPromoCode,
  onCheckout,
  receipt,
}: CheckoutSummaryProps) {
  const [promoInput, setPromoInput] = useState(promoCode ?? '');
  const [promoMessage, setPromoMessage] = useState<string | null>(null);

  const handleApplyPromo = () => {
    const applied = onApplyPromoCode(promoInput);

    if (applied) {
      setPromoInput(PROMO_CODE);
      setPromoMessage('SAVE10 applied for 10% off.');
      return;
    }

    setPromoMessage('Invalid promo code.');
  };

  return (
    <IonCard className="checkout-card">
      <IonCardHeader>
        <IonCardTitle>Checkout</IonCardTitle>
        <IonText color="medium">Apply promo codes and complete your purchase.</IonText>
      </IonCardHeader>

      <IonCardContent>
        <IonItem>
          <IonInput
            label="Promo code"
            labelPlacement="stacked"
            value={promoInput}
            placeholder={PROMO_CODE}
            onIonInput={(event) => setPromoInput(event.detail.value ?? '')}
          />
        </IonItem>

        <IonButton expand="block" fill="outline" onClick={handleApplyPromo}>
          Apply Promo
        </IonButton>

        {promoMessage && (
          <IonText color="medium" className="promo-message">
            {promoMessage}
          </IonText>
        )}

        <IonList inset>
          <IonItem lines="full">
            <IonLabel>Subtotal</IonLabel>
            <IonNote slot="end">{formatCurrency(subtotal)}</IonNote>
          </IonItem>
          <IonItem lines="full">
            <IonLabel>Discount</IonLabel>
            <IonNote slot="end">-{formatCurrency(discountAmount)}</IonNote>
          </IonItem>
          <IonItem lines="none">
            <IonLabel>
              <strong>Final total</strong>
            </IonLabel>
            <IonNote slot="end" className="summary-amount">
              {formatCurrency(total)}
            </IonNote>
          </IonItem>
        </IonList>

        <IonButton expand="block" disabled={!canCheckout} onClick={onCheckout}>
          Complete Purchase
        </IonButton>

        {receipt && (
          <div className="receipt">
            <div className="section-heading">
              <h2>Receipt</h2>
              <IonText color="medium">{new Date(receipt.purchasedAt).toLocaleString()}</IonText>
            </div>

            <IonList inset>
              <IonItem lines="full">
                <IonLabel>Items</IonLabel>
                <IonNote slot="end">
                  {receipt.items.reduce((count, item) => count + item.quantity, 0)}
                </IonNote>
              </IonItem>
              <IonItem lines="full">
                <IonLabel>Promo</IonLabel>
                <IonNote slot="end">{receipt.promoCode ?? 'None'}</IonNote>
              </IonItem>
              <IonItem lines="none">
                <IonLabel>Total paid</IonLabel>
                <IonNote slot="end" className="summary-amount">
                  {formatCurrency(receipt.total)}
                </IonNote>
              </IonItem>
            </IonList>
          </div>
        )}
      </IonCardContent>
    </IonCard>
  );
}
