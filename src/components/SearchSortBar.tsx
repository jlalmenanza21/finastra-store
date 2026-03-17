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
    <section className="controls-panel" aria-label="Search and sort products">
      <IonGrid className="controls-grid">
        <IonRow>
          <IonCol size="12">
            <IonSearchbar
              className="controls-search"
              value={query}
              placeholder="Search name, price, or category"
              onIonInput={(event) => onQueryChange(event.detail.value ?? '')}
            />
          </IonCol>

          <IonCol size="12" sizeMd="6">
            <IonItem className="controls-field" lines="none">
              <IonLabel position="stacked">Category</IonLabel>
              <IonSelect
                className="controls-select"
                interface="popover"
                value={selectedCategory}
                placeholder="All categories"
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
            <IonItem className="controls-field" lines="none">
              <IonLabel position="stacked">Sort by</IonLabel>
              <IonSelect
                className="controls-select"
                interface="popover"
                value={sortBy}
                placeholder="Select sort"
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
