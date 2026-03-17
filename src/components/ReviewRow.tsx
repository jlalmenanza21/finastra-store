import { IonItem, IonLabel, IonIcon, IonText, IonAvatar } from '@ionic/react';

import type { ProductReview } from '../types';
import { star, starHalf, starOutline } from 'ionicons/icons';

const maskReviewerName = (name: string) => `${name.split(' ')[0]} ***`;

const buildStars = (rating: number) =>
  Array.from({ length: 5 }, (_, index) => {
    const starValue = index + 1;

    if (rating >= starValue) {
      return star;
    }

    if (rating >= starValue - 0.5) {
      return starHalf;
    }

    return starOutline;
  });

export function ReviewRow({ review }: { review: ProductReview }) {
  const reviewDate = new Date(review.date).toLocaleDateString();

  // Get first letter for the avatar
  const initial = review.reviewerName.charAt(0).toUpperCase();

  return (
    <IonItem lines="none" className="review-row">
      {/* Fallback Avatar */}
      <IonAvatar slot="start" className="reviewer-avatar">
        <div className="avatar-placeholder">{initial}</div>
      </IonAvatar>

      <IonLabel className="review-label">
        <div className="review-header">
          <div className="review-stars">
            {buildStars(review.rating).map((icon, index) => (
              <IonIcon
                key={index}
                icon={icon}
                style={{ color: '#FFBF00' }}
                className={icon === star ? 'star-active' : 'star-inactive'}
              />
            ))}
          </div>
          <IonText color="medium" className="review-date">
            {reviewDate}
          </IonText>
        </div>

        <h3 className="review-comment">{review.comment}</h3>

        <div className="review-footer">
          <IonText className="reviewer-name">{maskReviewerName(review.reviewerName)}</IonText>
          <span className="verified-dot">•</span>
          <span className="verified-text">Verified Purchase</span>
        </div>
      </IonLabel>
    </IonItem>
  );
}
