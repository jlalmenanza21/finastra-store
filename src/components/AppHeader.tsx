import { IonBackButton, IonButtons, IonHeader, IonTitle, IonToolbar } from '@ionic/react';

interface AppHeaderProps {
  title: string;
  cartItemCount: number;
  backHref?: string;
}

export function AppHeader({ title, backHref }: AppHeaderProps) {
  return (
    <IonHeader>
      <IonToolbar className="header-toolbar">
        {backHref && (
          <IonButtons slot="start">
            <IonBackButton defaultHref={backHref} />
          </IonButtons>
        )}
        <IonTitle>{title}</IonTitle>
      </IonToolbar>
    </IonHeader>
  );
}
