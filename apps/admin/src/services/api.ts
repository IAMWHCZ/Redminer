import axios from 'axios';
import { RedmineConfig, Dashboard, User, Project, Issue } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

// 创建API实例
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 认证API
export const authApi = {
  login: (username: string, password: string) => 
    api.post<{ access_token: string; user: User }>('/auth/login', { username, password }),
  getProfile: () => api.get<User>('/auth/profile'),
};

// 管理API
const adminApiInstance = axios.create({
  baseURL: `${API_BASE_URL}/admin`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器 - 添加JWT令牌
adminApiInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 响应拦截器 - 处理认证错误
adminApiInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // 认证失败，清除本地存储的令牌并重定向到登录页
      localStorage.removeItem('access_token');
      localStorage.removeItem('user_info');
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

export const adminApi = {
  // Redmine配置
  getRedmineConfig: () => adminApiInstance.get<RedmineConfig>('/redmine-config'),
  createRedmineConfig: (config: Omit<RedmineConfig, 'id' | 'createdAt' | 'updatedAt'>) => 
    adminApiInstance.post<RedmineConfig>('/redmine-config', config),
  updateRedmineConfig: (id: number, config: Partial<RedmineConfig>) => 
    adminApiInstance.put<RedmineConfig>(`/redmine-config/${id}`, config),
  deleteRedmineConfig: (id: number) => adminApiInstance.delete(`/redmine-config/${id}`),

  // 仪表板
  getDashboard: () => adminApiInstance.get<Dashboard>('/dashboard'),

  // 用户
  getUsers: () => adminApiInstance.get<User[]>('/users'),

  // 项目
  getProjects: () => adminApiInstance.get<Project[]>('/projects'),

  // 问题
  getIssues: (projectId?: string) => {
    const params = projectId ? { project_id: projectId } : {};
    return adminApiInstance.get<Issue[]>('/issues', { params });
  },

  // 同步
  syncProjects: () => adminApiInstance.post('/sync/projects'),
  syncUsers: () => adminApiInstance.post('/sync/users'),
  syncIssues: (projectId?: number) => {
    const params = projectId ? { project_id: projectId } : {};
    return adminApiInstance.post('/sync/issues', null, { params });
  },
};