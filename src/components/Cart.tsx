import { IonButton, IonIcon, IonItem, IonLabel, IonList, IonNote, IonText } from '@ionic/react';
import { addCircleOutline, removeCircleOutline } from 'ionicons/icons';
import type { CartItem } from '../types';
import { formatCurrency } from '../utils/cartUtils';

interface CartProps {
  items: CartItem[];
  subtotal: number;
  onRemove: (item: CartItem) => void;
  onQuantityChange: (item: CartItem, quantity: number) => void;
}

export function Cart({ items, subtotal, onRemove, onQuantityChange }: CartProps) {
  return (
    <section className="">
      <div className="section-heading">
        <h2>Cart</h2>
        <IonText color="medium">{items.length} line items</IonText>
      </div>

      {items.length === 0 ? (
        <IonText color="medium">Your cart is empty.</IonText>
      ) : (
        <IonList inset className="cart-ion-list">
          {items.map((item) => (
            <article
              key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
              className="cart-item-card"
            >
              <div className="cart-item__thumb">
                <img src={item.thumbnail || item.image || item.images[0]} alt={item.title} />
              </div>

              <div className="cart-item__label">
                <h3>{item.title}</h3>
                <p>
                  {[
                    item.category,
                    item.selectedSize ? `Size ${item.selectedSize}` : null,
                    item.selectedColor || null,
                  ]
                    .filter(Boolean)
                    .join(' | ')}
                </p>
                <p>{formatCurrency(item.price)} each</p>
              </div>

              <div className="cart-item__actions">
                <div
                  className="cart-qty-stepper"
                  aria-label={`Quantity controls for ${item.title}`}
                >
                  <IonButton
                    fill="clear"
                    onClick={() => onQuantityChange(item, Math.max(1, item.quantity - 1))}
                    disabled={item.quantity <= 1}
                  >
                    <IonIcon icon={removeCircleOutline} slot="icon-only" color="medium" />
                  </IonButton>
                  <strong className="cart-qty-value">{item.quantity}</strong>
                  <IonButton fill="clear" onClick={() => onQuantityChange(item, item.quantity + 1)}>
                    <IonIcon icon={addCircleOutline} slot="icon-only" color="primary" />
                  </IonButton>
                </div>
                <IonNote>{formatCurrency(item.price * item.quantity)}</IonNote>
                <IonButton
                  fill="outline"
                  size="small"
                  color="medium"
                  onClick={() => onRemove(item)}
                >
                  Remove
                </IonButton>
              </div>
            </article>
          ))}
        </IonList>
      )}

      <IonItem lines="none" className="summary-item">
        <IonLabel>Subtotal</IonLabel>
        <IonNote slot="end" className="summary-amount">
          {formatCurrency(subtotal)}
        </IonNote>
      </IonItem>
    </section>
  );
}
