import { useEffect, useMemo, useState } from 'react';
import {
  IonAccordion,
  IonAccordionGroup,
  IonButton,
  IonCard,
  IonCardContent,
  IonChip,
  IonContent,
  IonGrid,
  IonImg,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonRow,
  IonCol,
  IonSelect,
  IonSelectOption,
  IonText,
  IonIcon,
} from '@ionic/react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { AppHeader } from '../components/AppHeader';
import { addToCart } from '../features/cart/cartSlice';
import type { Product } from '../types';
import { formatCurrency } from '../utils/cartUtils';
import { getShippingEstimateLabel } from '../utils/shippingUtils';
import 'swiper/css';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import { ReviewRow } from '../components/ReviewRow';
import { addCircleOutline, removeCircleOutline } from 'ionicons/icons';

interface ProductDetailsPageProps {
  cartItemCount: number;
}

const normalizeProduct = (product: Product): Product => ({
  ...product,
  image: product.image ?? product.thumbnail,
});

export function ProductDetailsPage({ cartItemCount }: ProductDetailsPageProps) {
  const dispatch = useAppDispatch();
  const { productId } = useParams<{ productId: string }>();
  const numericProductId = Number(productId);
  const knownProduct = useAppSelector((state) =>
    state.products.items.find((item) => item.id === numericProductId),
  );
  const [fetchedProduct, setFetchedProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  const product = knownProduct ?? (fetchedProduct?.id === numericProductId ? fetchedProduct : null);
  const loading = !knownProduct && !product && !error;
  const sizes = useMemo(() => product?.sizes ?? [], [product]);
  const colors = useMemo(() => product?.colors ?? [], [product]);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (knownProduct) {
      return;
    }

    let active = true;

    void getProductById(numericProductId)
      .then((result) => {
        if (!active) {
          return;
        }

        setFetchedProduct(normalizeProduct(result));
        setError(null);
      })
      .catch((fetchError: Error) => {
        if (!active) {
          return;
        }

        setError(fetchError.message);
      });

    return () => {
      active = false;
    };
  }, [knownProduct, numericProductId]);

  const gallery = useMemo(
    () => (product?.images?.length ? product.images : product ? [product.thumbnail] : []),
    [product],
  );

  return (
    <IonPage>
      <AppHeader title="Product Details" cartItemCount={cartItemCount} backHref="/shop" />

      <IonContent className="ion-padding store-content">
        <main className="app-shell">
          {loading && <IonText color="medium">Loading product...</IonText>}
          {error && <p className="error-text">{error}</p>}

          {product && (
            <section className="product-details">
              <IonGrid>
                <IonRow>
                  <IonCol size="12" sizeLg="6">
                    <IonCard className="product-details__gallery-card">
                      <Swiper
                        modules={[Pagination]}
                        pagination={{ clickable: true }}
                        className="product-details__swiper"
                      >
                        {gallery.map((image, index) => (
                          <SwiperSlide key={`${image}-${index}`}>
                            <div className="swiper-image-container">
                              <IonImg
                                className="product-details__hero-image"
                                src={image}
                                alt={`${product.title} ${index + 1}`}
                              />
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </IonCard>
                  </IonCol>

                  <IonCol size="12" sizeLg="6">
                    <IonCard className="product-details__info-card">
                      <IonCardContent>
                        <p className="eyebrow">{product.category}</p>
                        <h1 className="product-details__title">{product.title}</h1>
                        <p className="product-details__description">{product.description}</p>

                        <div className="product-details__headline">
                          <strong>{formatCurrency(product.price)}</strong>
                          <span>{product.brand ?? 'Generic'}</span>
                        </div>
                        <p className="product-details__shipping">
                          {getShippingEstimateLabel(product.shippingInformation)}
                        </p>

                        <div className="product-details__chips">
                          <IonChip>{product.rating.toFixed(1)} rating</IonChip>
                          <IonChip>{product.stock} in stock</IonChip>
                          <IonChip>{product.availabilityStatus}</IonChip>
                        </div>

                        <div className="product-details__purchase">
                          {sizes.length > 0 && (
                            <IonItem className="product-details__field">
                              <IonLabel>Size</IonLabel>
                              <IonSelect
                                value={selectedSize || sizes[0] || ''}
                                onIonChange={(event) => setSelectedSize(event.detail.value)}
                              >
                                {sizes.map((size) => (
                                  <IonSelectOption key={size} value={size}>
                                    {size}
                                  </IonSelectOption>
                                ))}
                              </IonSelect>
                            </IonItem>
                          )}

                          {colors.length > 0 && (
                            <IonItem className="product-details__field">
                              <IonLabel>Color</IonLabel>
                              <IonSelect
                                value={selectedColor || colors[0] || ''}
                                onIonChange={(event) => setSelectedColor(event.detail.value)}
                              >
                                {colors.map((color) => (
                                  <IonSelectOption key={color} value={color}>
                                    {color}
                                  </IonSelectOption>
                                ))}
                              </IonSelect>
                            </IonItem>
                          )}

                          <IonItem className="product-details__field" lines="none">
                            <IonLabel slot="start">Qty</IonLabel>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              {/* Minus Button */}
                              <IonButton
                                fill="clear"
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                disabled={quantity <= 1}
                              >
                                <IonIcon
                                  icon={removeCircleOutline}
                                  slot="icon-only"
                                  color="medium"
                                />
                              </IonButton>

                              {/* The Display - Styled to look like a field but non-editable or restricted */}
                              <strong
                                style={{
                                  fontSize: '1.2rem',
                                  minWidth: '20px',
                                  textAlign: 'center',
                                }}
                              >
                                {quantity}
                              </strong>

                              {/* Plus Button */}
                              <IonButton fill="clear" onClick={() => setQuantity(quantity + 1)}>
                                <IonIcon icon={addCircleOutline} slot="icon-only" color="primary" />
                              </IonButton>
                            </div>
                          </IonItem>

                          <IonButton
                            expand="block"
                            onClick={() =>
                              dispatch(
                                addToCart({
                                  product,
                                  selectedSize: selectedSize || sizes[0] || '',
                                  selectedColor: selectedColor || colors[0] || '',
                                  quantity,
                                }),
                              )
                            }
                          >
                            Add to Cart
                          </IonButton>
                        </div>
                      </IonCardContent>
                    </IonCard>
                  </IonCol>
                </IonRow>
              </IonGrid>

              <IonCard className="product-details__details-card">
                <IonCardContent>
                  <IonAccordionGroup>
                    <IonAccordion value="reviews">
                      <IonItem slot="header" lines="none">
                        <IonLabel>Reviews</IonLabel>
                        <IonText color="medium">{product.reviews.length} reviews</IonText>
                      </IonItem>
                      <div slot="content" className="product-details__accordion-content">
                        <IonList inset>
                          {product.reviews.map((review) => (
                            <ReviewRow
                              key={`${review.reviewerEmail}-${review.date}`}
                              review={review}
                            />
                          ))}
                        </IonList>
                      </div>
                    </IonAccordion>
                  </IonAccordionGroup>
                </IonCardContent>
              </IonCard>
            </section>
          )}
        </main>
      </IonContent>
    </IonPage>
  );
}
