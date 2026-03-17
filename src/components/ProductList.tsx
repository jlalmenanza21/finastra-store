import { IonCol, IonGrid, IonRow, IonText } from '@ionic/react';
import type { Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product, selectedSize: string, selectedColor: string) => void;
}

export function ProductList({ products, onAddToCart }: ProductListProps) {
  return (
    <section>
      <div className="section-heading">
        <h2>Products</h2>
        <IonText color="medium">{products.length} products</IonText>
      </div>

      {products.length === 0 ? (
        <section className="panel">
          <IonText color="medium">No products found.</IonText>
        </section>
      ) : (
        <IonGrid className="product-grid-shell">
          <IonRow>
            {products.map((product) => (
              <IonCol key={product.id} size="12" sizeMd="6" sizeLg="4">
                <ProductCard product={product} onAddToCart={onAddToCart} />
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>
      )}
    </section>
  );
}
