import React, { useState, useEffect } from 'react';
import './App.css';
import './locales/i18n';
import { useTranslation } from 'react-i18next';
import useRedmineConfig from './hooks/useRedmineConfig';

function App() {
  const { t } = useTranslation();
  const { config, isLoading, errors } = useRedmineConfig();
  const [isPopup, setIsPopup] = useState(false);

  useEffect(() => {
    // 检测是否在popup环境中运行
    setIsPopup(window.location.search.includes('popup=true'));
  }, []);

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>{t('loading')}</p>
      </div>
    );
  }

  if (Object.keys(errors).length > 0) {
    return (
      <div className="error-container">
        <h3>{t('error')}</h3>
        <p>{Object.values(errors).join(', ')}</p>
        <button onClick={() => window.location.reload()}>
          {t('retry')}
        </button>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="setup-container">
        <h3>{t('setupRequired')}</h3>
        <p>{t('setupDescription')}</p>
        <button onClick={() => chrome.runtime.openOptionsPage()}>
          {t('openSettings')}
        </button>
      </div>
    );
  }

  return (
    <div className={`app-container ${isPopup ? 'popup' : ''}`}>
      <header className="app-header">
        <h1>Redmine Extension</h1>
      </header>
      
      <main className="app-main">
        <div className="config-info">
          <h2>{t('currentConfig')}</h2>
          <div className="config-item">
            <span className="config-label">{t('url')}:</span>
            <span className="config-value">{config.baseUrl}</span>
          </div>
          <div className="config-item">
            <span className="config-label">{t('apiKey')}:</span>
            <span className="config-value">{'*'.repeat(8)}</span>
          </div>
        </div>
        
        <div className="action-buttons">
          <button 
            className="primary-button"
            onClick={() => chrome.tabs.create({ url: config.baseUrl })}
          >
            {t('openRedmine')}
          </button>
          <button 
            className="secondary-button"
            onClick={() => chrome.runtime.openOptionsPage()}
          >
            {t('settings')}
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;
