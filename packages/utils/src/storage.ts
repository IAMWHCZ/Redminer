import { RedmineConfig } from '@redminer/types';

// 本地存储键名
const STORAGE_KEYS = {
  REDMINE_CONFIGS: 'redminer_configs',
  ACTIVE_CONFIG: 'redminer_active_config',
  USER_SETTINGS: 'redminer_user_settings',
  LANGUAGE: 'redminer_language',
  THEME: 'redminer_theme'
} as const;

// 保存Redmine配置列表
export function saveRedmineConfigs(configs: RedmineConfig[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.REDMINE_CONFIGS, JSON.stringify(configs));
  } catch (error) {
    console.error('保存Redmine配置失败:', error);
  }
}

// 获取Redmine配置列表
export function getRedmineConfigs(): RedmineConfig[] {
  try {
    const configs = localStorage.getItem(STORAGE_KEYS.REDMINE_CONFIGS);
    return configs ? JSON.parse(configs) : [];
  } catch (error) {
    console.error('获取Redmine配置失败:', error);
    return [];
  }
}

// 保存当前激活的Redmine配置
export function saveActiveConfig(config: RedmineConfig): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_CONFIG, JSON.stringify(config));
  } catch (error) {
    console.error('保存激活配置失败:', error);
  }
}

// 获取当前激活的Redmine配置
export function getActiveConfig(): RedmineConfig | null {
  try {
    const config = localStorage.getItem(STORAGE_KEYS.ACTIVE_CONFIG);
    return config ? JSON.parse(config) : null;
  } catch (error) {
    console.error('获取激活配置失败:', error);
    return null;
  }
}

// 保存用户设置
export function saveUserSettings(settings: Record<string, any>): void {
  try {
    localStorage.setItem(STORAGE_KEYS.USER_SETTINGS, JSON.stringify(settings));
  } catch (error) {
    console.error('保存用户设置失败:', error);
  }
}

// 获取用户设置
export function getUserSettings(): Record<string, any> {
  try {
    const settings = localStorage.getItem(STORAGE_KEYS.USER_SETTINGS);
    return settings ? JSON.parse(settings) : {};
  } catch (error) {
    console.error('获取用户设置失败:', error);
    return {};
  }
}

// 保存语言设置
export function saveLanguage(language: string): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
  } catch (error) {
    console.error('保存语言设置失败:', error);
  }
}

// 获取语言设置
export function getLanguage(): string {
  try {
    return localStorage.getItem(STORAGE_KEYS.LANGUAGE) || 'zh-CN';
  } catch (error) {
    console.error('获取语言设置失败:', error);
    return 'zh-CN';
  }
}

// 保存主题设置
export function saveTheme(theme: string): void {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (error) {
    console.error('保存主题设置失败:', error);
  }
}

// 获取主题设置
export function getTheme(): string {
  try {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
  } catch (error) {
    console.error('获取主题设置失败:', error);
    return 'light';
  }
}

// 清除所有存储数据
export function clearAllStorage(): void {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  } catch (error) {
    console.error('清除存储数据失败:', error);
  }
}

// 检查本地存储是否可用
export function isLocalStorageAvailable(): boolean {
  try {
    const test = '__test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

// 会话存储相关函数
export function saveToSessionStorage(key: string, value: any): void {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('保存会话存储失败:', error);
  }
}

export function getFromSessionStorage(key: string): any {
  try {
    const value = sessionStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    console.error('获取会话存储失败:', error);
    return null;
  }
}

export function removeFromSessionStorage(key: string): void {
  try {
    sessionStorage.removeItem(key);
  } catch (error) {
    console.error('移除会话存储失败:', error);
  }
}