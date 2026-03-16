import {
  IonButton,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonText,
  IonThumbnail,
} from '@ionic/react';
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
            <IonItem
              key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
              className="cart-ion-item"
            >
              <IonThumbnail slot="start" className="cart-item__thumb">
                <img src={item.thumbnail || item.image || item.images[0]} alt={item.title} />
              </IonThumbnail>

              <IonLabel>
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
              </IonLabel>

              <div className="cart-item__actions">
                <IonInput
                  className="cart-qty-input"
                  type="number"
                  min={1}
                  value={item.quantity}
                  onIonInput={(event) => onQuantityChange(item, Number(event.detail.value ?? 1))}
                />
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
            </IonItem>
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
