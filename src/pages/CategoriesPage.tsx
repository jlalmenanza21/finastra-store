import { useEffect, useState } from 'react';
import { IonContent, IonIcon, IonItem, IonLabel, IonList, IonNote, IonPage } from '@ionic/react';
import { chevronForwardOutline } from 'ionicons/icons';
import { AppHeader } from '../components/AppHeader';
import { getProductCategories } from '../api/productsApi';
import type { ProductCategory } from '../types';

interface CategoriesPageProps {
  cartItemCount: number;
}

export function CategoriesPage({ cartItemCount }: CategoriesPageProps) {
  const [categories, setCategories] = useState<ProductCategory[]>([]);

  useEffect(() => {
    void getProductCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  return (
    <IonPage>
      <AppHeader title="Categories" cartItemCount={cartItemCount} />

      <IonContent className="ion-padding store-content">
        <main className="app-shell">
          <section className="hero-panel">
            <p className="eyebrow">Browse by category</p>
            <h1>Jump into a category and land back in the shop with the filter already applied.</h1>
          </section>

          <IonList inset className="category-list">
            {categories.map((category) => (
              <IonItem
                key={category.slug}
                button
                detail={false}
                routerLink={`/shop?category=${category.slug}`}
                className="category-list__item"
              >
                <IonLabel>
                  <h2>{category.name}</h2>
                  <p>{category.slug}</p>
                </IonLabel>
                <IonNote slot="end">
                  <IonIcon icon={chevronForwardOutline} />
                </IonNote>
              </IonItem>
            ))}
          </IonList>
        </main>
      </IonContent>
    </IonPage>
  );
}
