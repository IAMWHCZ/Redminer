import React from 'react';
import { 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar, 
  IonContent, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardContent,
  IonButton,
  IonIcon,
  IonItem,
  IonLabel,
  IonList
} from '@ionic/react';
import { logIn, addCircle, time } from 'ionicons/icons';

const Tab1: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Redmine Mobile</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Redmine Mobile</IonTitle>
          </IonToolbar>
        </IonHeader>
        
        <div className="ion-padding">
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>欢迎使用 Redmine Mobile</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              这是 Redmine 移动端应用，让您随时随地管理项目和任务。
            </IonCardContent>
          </IonCard>

          <IonCard>
            <IonCardHeader>
              <IonCardTitle>快速操作</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonList>
                <IonItem button>
                  <IonIcon slot="start" icon={logIn} />
                  <IonLabel>连接到 Redmine 服务器</IonLabel>
                </IonItem>
                <IonItem button>
                  <IonIcon slot="start" icon={addCircle} />
                  <IonLabel>创建新任务</IonLabel>
                </IonItem>
                <IonItem button>
                  <IonIcon slot="start" icon={time} />
                  <IonLabel>查看最近活动</IonLabel>
                </IonItem>
              </IonList>
            </IonCardContent>
          </IonCard>

          <div className="ion-text-center ion-margin-top">
            <IonButton expand="block" fill="outline">
              开始使用
            </IonButton>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;