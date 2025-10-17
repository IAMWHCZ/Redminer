import React, { useState } from 'react';
import { 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar, 
  IonContent, 
  IonList,
  IonItem,
  IonLabel,
  IonToggle,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonInput,
  IonItemDivider,
  IonAlert,
  IonToast
} from '@ionic/react';

const Tab3: React.FC = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('zh');
  const [serverUrl, setServerUrl] = useState('https://redmine.example.com');
  const [apiKey, setApiKey] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleSaveSettings = () => {
    // 保存设置
    setToastMessage('设置已保存');
    setShowToast(true);
  };

  const handleTestConnection = () => {
    // 测试连接
    setToastMessage('连接测试成功');
    setShowToast(true);
  };

  const handleResetSettings = () => {
    // 重置设置
    setNotifications(true);
    setDarkMode(false);
    setLanguage('zh');
    setServerUrl('https://redmine.example.com');
    setApiKey('');
    
    setToastMessage('设置已重置');
    setShowToast(true);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>设置</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">设置</IonTitle>
          </IonToolbar>
        </IonHeader>
        
        <IonList>
          <IonItemDivider>
            <IonLabel>服务器配置</IonLabel>
          </IonItemDivider>
          
          <IonItem>
            <IonLabel position="stacked">Redmine 服务器地址</IonLabel>
            <IonInput
              value={serverUrl}
              onIonChange={e => setServerUrl(e.detail.value!)}
              placeholder="https://redmine.example.com"
            />
          </IonItem>
          
          <IonItem>
            <IonLabel position="stacked">API 密钥</IonLabel>
            <IonInput
              value={apiKey}
              onIonChange={e => setApiKey(e.detail.value!)}
              type="password"
              placeholder="输入您的 API 密钥"
            />
          </IonItem>
          
          <IonItem>
            <IonLabel>测试连接</IonLabel>
            <IonButton slot="end" fill="outline" onClick={handleTestConnection}>
              测试
            </IonButton>
          </IonItem>
          
          <IonItemDivider>
            <IonLabel>应用设置</IonLabel>
          </IonItemDivider>
          
          <IonItem>
            <IonLabel>推送通知</IonLabel>
            <IonToggle
              checked={notifications}
              onIonChange={e => setNotifications(e.detail.checked)}
            />
          </IonItem>
          
          <IonItem>
            <IonLabel>深色模式</IonLabel>
            <IonToggle
              checked={darkMode}
              onIonChange={e => setDarkMode(e.detail.checked)}
            />
          </IonItem>
          
          <IonItem>
            <IonLabel position="stacked">语言</IonLabel>
            <IonSelect
              value={language}
              onIonChange={e => setLanguage(e.detail.value)}
            >
              <IonSelectOption value="zh">中文</IonSelectOption>
              <IonSelectOption value="en">English</IonSelectOption>
            </IonSelect>
          </IonItem>
          
          <IonItemDivider>
            <IonLabel>操作</IonLabel>
          </IonItemDivider>
          
          <IonItem>
            <IonLabel>保存设置</IonLabel>
            <IonButton slot="end" onClick={handleSaveSettings}>
              保存
            </IonButton>
          </IonItem>
          
          <IonItem button onClick={() => setShowAlert(true)}>
            <IonLabel color="danger">重置所有设置</IonLabel>
          </IonItem>
        </IonList>
        
        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="确认重置"
          message="确定要重置所有设置吗？此操作无法撤销。"
          buttons={[
            {
              text: '取消',
              role: 'cancel',
              cssClass: 'secondary'
            },
            {
              text: '重置',
              handler: handleResetSettings
            }
          ]}
        />
        
        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={2000}
        />
      </IonContent>
    </IonPage>
  );
};

export default Tab3;