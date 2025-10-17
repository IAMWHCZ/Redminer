import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { RedmineConfig, ValidationError, TestResult } from '@redminer/types';

// 创建API实例
export function createApiInstance(config: RedmineConfig): AxiosInstance {
  const instance = axios.create({
    baseURL: config.baseUrl,
    headers: {
      'Content-Type': 'application/json',
      'X-Redmine-API-Key': config.apiKey
    },
    timeout: 10000
  });

  // 请求拦截器
  instance.interceptors.request.use(
    (config) => {
      // 可以在这里添加通用的请求处理逻辑
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // 响应拦截器
  instance.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      // 可以在这里添加通用的错误处理逻辑
      return Promise.reject(error);
    }
  );

  return instance;
}

// 测试API连接
export async function testApiConnection(config: RedmineConfig): Promise<TestResult> {
  try {
    const api = createApiInstance(config);
    const response = await api.get('/users/current.json');
    return {
      success: true,
      message: 'API连接成功'
    };
  } catch (error: any) {
    let message = 'API连接失败';
    if (error.response) {
      message = `API错误: ${error.response.status} ${error.response.statusText}`;
    } else if (error.request) {
      message = '无法连接到服务器，请检查URL和网络连接';
    } else {
      message = error.message || '未知错误';
    }
    return {
      success: false,
      message
    };
  }
}

// 验证Redmine配置
export function validateRedmineConfig(config: Partial<RedmineConfig>): ValidationError {
  const errors: ValidationError = {};

  if (!config.baseUrl) {
    errors.baseUrl = '请输入Redmine服务器地址';
  } else if (!isValidUrl(config.baseUrl)) {
    errors.baseUrl = '请输入有效的URL';
  }

  if (!config.apiKey) {
    errors.apiKey = '请输入API密钥';
  }

  return errors;
}

// 检查URL是否有效
function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// 通用API请求方法
export async function apiRequest<T>(
  api: AxiosInstance,
  method: 'get' | 'post' | 'put' | 'delete',
  url: string,
  data?: any,
  config?: AxiosRequestConfig
): Promise<T> {
  try {
    let response: AxiosResponse<T>;

    switch (method) {
      case 'get':
        response = await api.get<T>(url, config);
        break;
      case 'post':
        response = await api.post<T>(url, data, config);
        break;
      case 'put':
        response = await api.put<T>(url, data, config);
        break;
      case 'delete':
        response = await api.delete<T>(url, config);
        break;
      default:
        throw new Error(`不支持的HTTP方法: ${method}`);
    }

    return response.data;
  } catch (error: any) {
    throw error;
  }
}