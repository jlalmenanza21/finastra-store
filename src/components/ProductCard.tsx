import { useState } from 'react';
import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonImg,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonButton,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';

import type { Product } from '../types';
import { formatCurrency } from '../utils/cartUtils';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, selectedSize: string, selectedColor: string) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const history = useHistory();
  const sizes = product.sizes ?? [];
  const colors = product.colors ?? [];
  const [selectedSize, setSelectedSize] = useState(sizes[0] ?? '');
  const [selectedColor, setSelectedColor] = useState(colors[0] ?? '');

  return (
    <IonCard className="product-card" button onClick={() => history.push(`/shop/${product.id}`)}>
      <div className="product-card__media">
        <IonImg
          className="product-card__image"
          src={product.thumbnail || product.image || product.images[0]}
          alt={product.title}
        />
        {product.description && (
          <div className="product-card__description-hover">
            <p>{product.description}</p>
          </div>
        )}
      </div>

      <IonCardHeader className="product-card__header">
        <IonCardSubtitle>{product.category}</IonCardSubtitle>
        <IonCardTitle className="product-card__title">{product.title}</IonCardTitle>
        <div className="product-card__headline">
          <strong className="product-card__price">{formatCurrency(product.price)}</strong>
          <span className="product-card__brand">{product.brand ?? 'Generic'}</span>
        </div>
      </IonCardHeader>

      <IonCardContent className="product-card__content">
        <div className="product-card__meta">
          <span>{product.rating.toFixed(1)} rating</span>
          <span>{product.stock} in stock</span>
        </div>

        {sizes.length > 0 && (
          <IonItem className="product-card__field" onClick={(event) => event.stopPropagation()}>
            <IonLabel>Size</IonLabel>
            <IonSelect value={selectedSize} onIonChange={(e) => setSelectedSize(e.detail.value)}>
              {sizes.map((size) => (
                <IonSelectOption key={size} value={size}>
                  {size}
                </IonSelectOption>
              ))}
            </IonSelect>
          </IonItem>
        )}

        {colors.length > 0 && (
          <IonItem className="product-card__field" onClick={(event) => event.stopPropagation()}>
            <IonLabel>Color</IonLabel>
            <IonSelect value={selectedColor} onIonChange={(e) => setSelectedColor(e.detail.value)}>
              {colors.map((color) => (
                <IonSelectOption key={color} value={color}>
                  {color}
                </IonSelectOption>
              ))}
            </IonSelect>
          </IonItem>
        )}

        <IonButton
          expand="block"
          className="product-card__button"
          onClick={(event) => {
            event.stopPropagation();
            onAddToCart(product, selectedSize, selectedColor);
          }}
        >
          Add to Cart
        </IonButton>
      </IonCardContent>
    </IonCard>
  );
}
