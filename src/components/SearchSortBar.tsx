import {
  IonCol,
  IonGrid,
  IonItem,
  IonLabel,
  IonRow,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
} from '@ionic/react';
import type { ProductCategory } from '../types';
import type { ProductSortOption } from '../utils/productUtils';

interface SearchSortBarProps {
  query: string;
  sortBy: ProductSortOption;
  categories: ProductCategory[];
  selectedCategory: string;
  onQueryChange: (value: string) => void;
  onSortChange: (value: ProductSortOption) => void;
  onCategoryChange: (value: string) => void;
}

export function SearchSortBar({
  query,
  sortBy,
  categories,
  selectedCategory,
  onQueryChange,
  onSortChange,
  onCategoryChange,
}: SearchSortBarProps) {
  return (
    <section className="panel controls-panel" aria-label="Search and sort products">
      <IonGrid className="controls-grid">
        <IonRow>
          <IonCol size="12">
            <IonSearchbar
              value={query}
              placeholder="Search name, price, or category"
              onIonInput={(event) => onQueryChange(event.detail.value ?? '')}
            />
          </IonCol>

          <IonCol size="12" sizeMd="6">
            <IonItem>
              <IonLabel>Category</IonLabel>
              <IonSelect
                interface="popover"
                value={selectedCategory}
                onIonChange={(event) => onCategoryChange(event.detail.value)}
              >
                <IonSelectOption value="">All categories</IonSelectOption>
                {categories.map((category) => (
                  <IonSelectOption key={category.slug} value={category.slug}>
                    {category.name}
                  </IonSelectOption>
                ))}
              </IonSelect>
            </IonItem>
          </IonCol>

          <IonCol size="12" sizeMd="6">
            <IonItem>
              <IonLabel>Sort by</IonLabel>
              <IonSelect
                interface="popover"
                value={sortBy}
                onIonChange={(event) => onSortChange(event.detail.value as ProductSortOption)}
              >
                <IonSelectOption value="name">Name</IonSelectOption>
                <IonSelectOption value="price">Price</IonSelectOption>
                <IonSelectOption value="category">Category</IonSelectOption>
              </IonSelect>
            </IonItem>
          </IonCol>
        </IonRow>
      </IonGrid>
    </section>
  );
}
