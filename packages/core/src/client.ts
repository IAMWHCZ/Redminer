import axios, { AxiosInstance, AxiosResponse } from 'axios';
import {
  RedmineConfig,
  RedmineUser,
  RedmineProject,
  RedmineIssue,
  RedmineIssueStatus,
  RedmineTracker,
  RedminePriority,
  ListOptions,
  CreateIssueOptions,
  UpdateIssueOptions,
  RedmineTimeEntry,
  CreateTimeEntryOptions,
  RedmineVersion,
  RedmineActivity,
} from './types';

export class RedmineClient {
  private client: AxiosInstance;
  private config: RedmineConfig;

  constructor(config: RedmineConfig) {
    this.config = config;
    this.client = axios.create({
      baseURL: config.baseUrl,
      headers: {
        'X-Redmine-API-Key': config.apiKey,
        'Content-Type': 'application/json',
      },
    });
  }

  // 用户相关 API
  async getCurrentUser(): Promise<RedmineUser> {
    const response = await this.client.get<{ user: RedmineUser }>('/users/current.json');
    return response.data.user;
  }

  async getUser(id: number): Promise<RedmineUser> {
    const response = await this.client.get<{ user: RedmineUser }>(`/users/${id}.json`);
    return response.data.user;
  }

  async listUsers(options: ListOptions = {}): Promise<{ users: RedmineUser[]; total_count: number; offset: number; limit: number }> {
    const params = new URLSearchParams();
    Object.entries(options).forEach(([key, value]) => {
      if (value !== undefined) {
        if (Array.isArray(value)) {
          value.forEach(v => params.append(key, v.toString()));
        } else {
          params.append(key, value.toString());
        }
      }
    });

    const response = await this.client.get<{ users: RedmineUser[]; total_count: number; offset: number; limit: number }>(
      `/users.json?${params.toString()}`
    );
    return response.data;
  }

  // 项目相关 API
  async getProject(id: string | number): Promise<RedmineProject> {
    const response = await this.client.get<{ project: RedmineProject }>(`/projects/${id}.json?include=trackers,issue_categories`);
    return response.data.project;
  }

  async listProjects(options: ListOptions = {}): Promise<{ projects: RedmineProject[]; total_count: number; offset: number; limit: number }> {
    const params = new URLSearchParams();
    Object.entries(options).forEach(([key, value]) => {
      if (value !== undefined) {
        if (Array.isArray(value)) {
          value.forEach(v => params.append(key, v.toString()));
        } else {
          params.append(key, value.toString());
        }
      }
    });

    const response = await this.client.get<{ projects: RedmineProject[]; total_count: number; offset: number; limit: number }>(
      `/projects.json?${params.toString()}`
    );
    return response.data;
  }

  // 问题相关 API
  async getIssue(id: number): Promise<RedmineIssue> {
    const response = await this.client.get<{ issue: RedmineIssue }>(`/issues/${id}.json?include=journals,watchers,relations,attachments`);
    return response.data.issue;
  }

  async listIssues(options: ListOptions = {}): Promise<{ issues: RedmineIssue[]; total_count: number; offset: number; limit: number }> {
    const params = new URLSearchParams();
    Object.entries(options).forEach(([key, value]) => {
      if (value !== undefined) {
        if (Array.isArray(value)) {
          value.forEach(v => params.append(key, v.toString()));
        } else {
          params.append(key, value.toString());
        }
      }
    });

    const response = await this.client.get<{ issues: RedmineIssue[]; total_count: number; offset: number; limit: number }>(
      `/issues.json?${params.toString()}`
    );
    return response.data;
  }

  async createIssue(options: CreateIssueOptions): Promise<RedmineIssue> {
    const response = await this.client.post<{ issue: RedmineIssue }>('/issues.json', {
      issue: options,
    });
    return response.data.issue;
  }

  async updateIssue(id: number, options: UpdateIssueOptions): Promise<void> {
    await this.client.put(`/issues/${id}.json`, {
      issue: options,
    });
  }

  async deleteIssue(id: number): Promise<void> {
    await this.client.delete(`/issues/${id}.json`);
  }

  // 问题状态相关 API
  async listIssueStatuses(): Promise<RedmineIssueStatus[]> {
    const response = await this.client.get<{ issue_statuses: RedmineIssueStatus[] }>('/issue_statuses.json');
    return response.data.issue_statuses;
  }

  // 跟踪器相关 API
  async listTrackers(): Promise<RedmineTracker[]> {
    const response = await this.client.get<{ trackers: RedmineTracker[] }>('/trackers.json');
    return response.data.trackers;
  }

  // 优先级相关 API
  async listPriorities(): Promise<RedminePriority[]> {
    const response = await this.client.get<{ priorities: RedminePriority[] }>('/enumerations/priorities.json');
    return response.data.priorities;
  }

  // 时间记录相关 API
  async getTimeEntry(id: number): Promise<RedmineTimeEntry> {
    const response = await this.client.get<{ time_entry: RedmineTimeEntry }>(`/time_entries/${id}.json`);
    return response.data.time_entry;
  }

  async listTimeEntries(options: ListOptions = {}): Promise<{ time_entries: RedmineTimeEntry[]; total_count: number; offset: number; limit: number }> {
    const params = new URLSearchParams();
    Object.entries(options).forEach(([key, value]) => {
      if (value !== undefined) {
        if (Array.isArray(value)) {
          value.forEach(v => params.append(key, v.toString()));
        } else {
          params.append(key, value.toString());
        }
      }
    });

    const response = await this.client.get<{ time_entries: RedmineTimeEntry[]; total_count: number; offset: number; limit: number }>(
      `/time_entries.json?${params.toString()}`
    );
    return response.data;
  }

  async createTimeEntry(options: CreateTimeEntryOptions): Promise<RedmineTimeEntry> {
    const response = await this.client.post<{ time_entry: RedmineTimeEntry }>('/time_entries.json', {
      time_entry: options,
    });
    return response.data.time_entry;
  }

  async updateTimeEntry(id: number, options: Partial<CreateTimeEntryOptions>): Promise<void> {
    await this.client.put(`/time_entries/${id}.json`, {
      time_entry: options,
    });
  }

  async deleteTimeEntry(id: number): Promise<void> {
    await this.client.delete(`/time_entries/${id}.json`);
  }

  // 版本相关 API
  async getVersion(id: number): Promise<RedmineVersion> {
    const response = await this.client.get<{ version: RedmineVersion }>(`/versions/${id}.json`);
    return response.data.version;
  }

  async listVersions(projectId: number): Promise<{ versions: RedmineVersion[]; total_count: number; offset: number; limit: number }> {
    const response = await this.client.get<{ versions: RedmineVersion[]; total_count: number; offset: number; limit: number }>(
      `/projects/${projectId}/versions.json`
    );
    return response.data;
  }

  // 文件上传
  async uploadFile(file: File): Promise<{ upload: { token: string } }> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await this.client.post<{ upload: { token: string } }>('/uploads.json', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  // 活动相关 API
  async listActivities(options: ListOptions = {}): Promise<{ activities: RedmineActivity[]; total_count: number; offset: number; limit: number }> {
    const params = new URLSearchParams();
    Object.entries(options).forEach(([key, value]) => {
      if (value !== undefined) {
        if (Array.isArray(value)) {
          value.forEach(v => params.append(key, v.toString()));
        } else {
          params.append(key, value.toString());
        }
      }
    });

    const response = await this.client.get<{ activities: RedmineActivity[]; total_count: number; offset: number; limit: number }>(
      `/activities.json?${params.toString()}`
    );
    return response.data;
  }
}