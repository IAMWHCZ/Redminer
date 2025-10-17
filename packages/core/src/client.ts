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
  RedmineIssueCategory,
  RedmineRole,
  RedmineGroup,
  RedmineMembership,
  RedmineQuery,
  RedmineNews,
  RedmineWikiPage,
  CreateProjectOptions,
  UpdateProjectOptions,
  CreateVersionOptions,
  UpdateVersionOptions,
  CreateIssueCategoryOptions,
  UpdateIssueCategoryOptions,
  CreateMembershipOptions,
  UpdateMembershipOptions,
  CreateWikiPageOptions,
  UpdateWikiPageOptions,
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
  /**
   * 获取当前用户信息
   * @returns 当前用户信息
   */
  async getCurrentUser(): Promise<RedmineUser> {
    const response = await this.client.get<{ user: RedmineUser }>('/users/current.json');
    return response.data.user;
  }

  /**
   * 根据ID获取用户信息
   * @param id 用户ID
   * @returns 用户信息
   */
  async getUser(id: number): Promise<RedmineUser> {
    const response = await this.client.get<{ user: RedmineUser }>(`/users/${id}.json`);
    return response.data.user;
  }

  /**
   * 获取用户列表
   * @param options 查询选项
   * @returns 用户列表及分页信息
   */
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

  /**
   * 创建用户
   * @param user 用户信息
   * @returns 创建的用户信息
   */
  async createUser(user: Partial<RedmineUser>): Promise<RedmineUser> {
    const response = await this.client.post<{ user: RedmineUser }>('/users.json', { user });
    return response.data.user;
  }

  /**
   * 更新用户
   * @param id 用户ID
   * @param user 用户信息
   */
  async updateUser(id: number, user: Partial<RedmineUser>): Promise<void> {
    await this.client.put(`/users/${id}.json`, { user });
  }

  /**
   * 删除用户
   * @param id 用户ID
   */
  async deleteUser(id: number): Promise<void> {
    await this.client.delete(`/users/${id}.json`);
  }

  // 项目相关 API
  /**
   * 根据ID获取项目信息
   * @param id 项目ID
   * @returns 项目信息
   */
  async getProject(id: string | number): Promise<RedmineProject> {
    const response = await this.client.get<{ project: RedmineProject }>(`/projects/${id}.json?include=trackers,issue_categories`);
    return response.data.project;
  }

  /**
   * 获取项目列表
   * @param options 查询选项
   * @returns 项目列表及分页信息
   */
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

  /**
   * 创建项目
   * @param options 项目创建选项
   * @returns 创建的项目信息
   */
  async createProject(options: CreateProjectOptions): Promise<RedmineProject> {
    const response = await this.client.post<{ project: RedmineProject }>('/projects.json', { project: options });
    return response.data.project;
  }

  /**
   * 更新项目
   * @param id 项目ID
   * @param options 项目更新选项
   */
  async updateProject(id: number, options: UpdateProjectOptions): Promise<void> {
    await this.client.put(`/projects/${id}.json`, { project: options });
  }

  /**
   * 删除项目
   * @param id 项目ID
   */
  async deleteProject(id: number): Promise<void> {
    await this.client.delete(`/projects/${id}.json`);
  }

  // 问题相关 API
  /**
   * 根据ID获取问题详情
   * @param id 问题ID
   * @returns 问题详情
   */
  async getIssue(id: number): Promise<RedmineIssue> {
    const response = await this.client.get<{ issue: RedmineIssue }>(`/issues/${id}.json?include=journals,watchers,relations,attachments`);
    return response.data.issue;
  }

  /**
   * 获取问题列表
   * @param options 查询选项
   * @returns 问题列表及分页信息
   */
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

  /**
   * 创建问题
   * @param options 问题创建选项
   * @returns 创建的问题信息
   */
  async createIssue(options: CreateIssueOptions): Promise<RedmineIssue> {
    const response = await this.client.post<{ issue: RedmineIssue }>('/issues.json', {
      issue: options,
    });
    return response.data.issue;
  }

  /**
   * 更新问题
   * @param id 问题ID
   * @param options 问题更新选项
   */
  async updateIssue(id: number, options: UpdateIssueOptions): Promise<void> {
    await this.client.put(`/issues/${id}.json`, {
      issue: options,
    });
  }

  /**
   * 删除问题
   * @param id 问题ID
   */
  async deleteIssue(id: number): Promise<void> {
    await this.client.delete(`/issues/${id}.json`);
  }

  /**
   * 添加问题关注者
   * @param id 问题ID
   * @param userId 用户ID
   */
  async addWatcher(id: number, userId: number): Promise<void> {
    await this.client.post(`/issues/${id}/watchers.json`, { user_id: userId });
  }

  /**
   * 移除问题关注者
   * @param id 问题ID
   * @param userId 用户ID
   */
  async removeWatcher(id: number, userId: number): Promise<void> {
    await this.client.delete(`/issues/${id}/watchers/${userId}.json`);
  }

  // 问题状态相关 API
  /**
   * 获取问题状态列表
   * @returns 问题状态列表
   */
  async listIssueStatuses(): Promise<RedmineIssueStatus[]> {
    const response = await this.client.get<{ issue_statuses: RedmineIssueStatus[] }>('/issue_statuses.json');
    return response.data.issue_statuses;
  }

  // 跟踪器相关 API
  /**
   * 获取跟踪器列表
   * @returns 跟踪器列表
   */
  async listTrackers(): Promise<RedmineTracker[]> {
    const response = await this.client.get<{ trackers: RedmineTracker[] }>('/trackers.json');
    return response.data.trackers;
  }

  // 优先级相关 API
  /**
   * 获取优先级列表
   * @returns 优先级列表
   */
  async listPriorities(): Promise<RedminePriority[]> {
    const response = await this.client.get<{ priorities: RedminePriority[] }>('/enumerations/priorities.json');
    return response.data.priorities;
  }

  // 时间记录相关 API
  /**
   * 根据ID获取时间记录
   * @param id 时间记录ID
   * @returns 时间记录
   */
  async getTimeEntry(id: number): Promise<RedmineTimeEntry> {
    const response = await this.client.get<{ time_entry: RedmineTimeEntry }>(`/time_entries/${id}.json`);
    return response.data.time_entry;
  }

  /**
   * 获取时间记录列表
   * @param options 查询选项
   * @returns 时间记录列表及分页信息
   */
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

  /**
   * 创建时间记录
   * @param options 时间记录创建选项
   * @returns 创建的时间记录
   */
  async createTimeEntry(options: CreateTimeEntryOptions): Promise<RedmineTimeEntry> {
    const response = await this.client.post<{ time_entry: RedmineTimeEntry }>('/time_entries.json', {
      time_entry: options,
    });
    return response.data.time_entry;
  }

  /**
   * 更新时间记录
   * @param id 时间记录ID
   * @param options 时间记录更新选项
   */
  async updateTimeEntry(id: number, options: Partial<CreateTimeEntryOptions>): Promise<void> {
    await this.client.put(`/time_entries/${id}.json`, {
      time_entry: options,
    });
  }

  /**
   * 删除时间记录
   * @param id 时间记录ID
   */
  async deleteTimeEntry(id: number): Promise<void> {
    await this.client.delete(`/time_entries/${id}.json`);
  }

  // 版本相关 API
  /**
   * 根据ID获取版本信息
   * @param id 版本ID
   * @returns 版本信息
   */
  async getVersion(id: number): Promise<RedmineVersion> {
    const response = await this.client.get<{ version: RedmineVersion }>(`/versions/${id}.json`);
    return response.data.version;
  }

  /**
   * 获取项目版本列表
   * @param projectId 项目ID
   * @returns 版本列表及分页信息
   */
  async listVersions(projectId: number): Promise<{ versions: RedmineVersion[]; total_count: number; offset: number; limit: number }> {
    const response = await this.client.get<{ versions: RedmineVersion[]; total_count: number; offset: number; limit: number }>(
      `/projects/${projectId}/versions.json`
    );
    return response.data;
  }

  /**
   * 创建版本
   * @param options 版本创建选项
   * @returns 创建的版本信息
   */
  async createVersion(options: CreateVersionOptions): Promise<RedmineVersion> {
    const response = await this.client.post<{ version: RedmineVersion }>('/projects/' + options.project_id + '/versions.json', {
      version: options,
    });
    return response.data.version;
  }

  /**
   * 更新版本
   * @param id 版本ID
   * @param options 版本更新选项
   */
  async updateVersion(id: number, options: UpdateVersionOptions): Promise<void> {
    await this.client.put(`/versions/${id}.json`, {
      version: options,
    });
  }

  /**
   * 删除版本
   * @param id 版本ID
   */
  async deleteVersion(id: number): Promise<void> {
    await this.client.delete(`/versions/${id}.json`);
  }

  // 问题分类相关 API
  /**
   * 根据ID获取问题分类
   * @param id 问题分类ID
   * @returns 问题分类信息
   */
  async getIssueCategory(id: number): Promise<RedmineIssueCategory> {
    const response = await this.client.get<{ issue_category: RedmineIssueCategory }>(`/issue_categories/${id}.json`);
    return response.data.issue_category;
  }

  /**
   * 获取项目问题分类列表
   * @param projectId 项目ID
   * @returns 问题分类列表
   */
  async listIssueCategories(projectId: number): Promise<{ issue_categories: RedmineIssueCategory[] }> {
    const response = await this.client.get<{ issue_categories: RedmineIssueCategory[] }>(`/projects/${projectId}/issue_categories.json`);
    return response.data;
  }

  /**
   * 创建问题分类
   * @param options 问题分类创建选项
   * @returns 创建的问题分类
   */
  async createIssueCategory(options: CreateIssueCategoryOptions): Promise<RedmineIssueCategory> {
    const response = await this.client.post<{ issue_category: RedmineIssueCategory }>(
      `/projects/${options.project_id}/issue_categories.json`,
      { issue_category: options }
    );
    return response.data.issue_category;
  }

  /**
   * 更新问题分类
   * @param id 问题分类ID
   * @param options 问题分类更新选项
   */
  async updateIssueCategory(id: number, options: UpdateIssueCategoryOptions): Promise<void> {
    await this.client.put(`/issue_categories/${id}.json`, {
      issue_category: options,
    });
  }

  /**
   * 删除问题分类
   * @param id 问题分类ID
   * @param reassignToId 重新分配到的分类ID
   */
  async deleteIssueCategory(id: number, reassignToId?: number): Promise<void> {
    const params = reassignToId ? `?reassign_to_id=${reassignToId}` : '';
    await this.client.delete(`/issue_categories/${id}.json${params}`);
  }

  // 成员相关 API
  /**
   * 根据ID获取成员信息
   * @param id 成员ID
   * @returns 成员信息
   */
  async getMembership(id: number): Promise<RedmineMembership> {
    const response = await this.client.get<{ membership: RedmineMembership }>(`/memberships/${id}.json`);
    return response.data.membership;
  }

  /**
   * 获取项目成员列表
   * @param projectId 项目ID
   * @returns 成员列表
   */
  async listMemberships(projectId: number): Promise<{ memberships: RedmineMembership[] }> {
    const response = await this.client.get<{ memberships: RedmineMembership[] }>(`/projects/${projectId}/memberships.json`);
    return response.data;
  }

  /**
   * 创建成员
   * @param projectId 项目ID
   * @param options 成员创建选项
   * @returns 创建的成员信息
   */
  async createMembership(projectId: number, options: CreateMembershipOptions): Promise<RedmineMembership> {
    const response = await this.client.post<{ membership: RedmineMembership }>(`/projects/${projectId}/memberships.json`, {
      membership: options,
    });
    return response.data.membership;
  }

  /**
   * 更新成员
   * @param id 成员ID
   * @param options 成员更新选项
   */
  async updateMembership(id: number, options: UpdateMembershipOptions): Promise<void> {
    await this.client.put(`/memberships/${id}.json`, {
      membership: options,
    });
  }

  /**
   * 删除成员
   * @param id 成员ID
   */
  async deleteMembership(id: number): Promise<void> {
    await this.client.delete(`/memberships/${id}.json`);
  }

  // 角色相关 API
  /**
   * 获取角色列表
   * @returns 角色列表
   */
  async listRoles(): Promise<{ roles: RedmineRole[] }> {
    const response = await this.client.get<{ roles: RedmineRole[] }>('/roles.json');
    return response.data;
  }

  /**
   * 根据ID获取角色信息
   * @param id 角色ID
   * @returns 角色信息
   */
  async getRole(id: number): Promise<RedmineRole> {
    const response = await this.client.get<{ role: RedmineRole }>(`/roles/${id}.json`);
    return response.data.role;
  }

  // 组相关 API
  /**
   * 获取组列表
   * @returns 组列表
   */
  async listGroups(): Promise<{ groups: RedmineGroup[] }> {
    const response = await this.client.get<{ groups: RedmineGroup[] }>('/groups.json');
    return response.data;
  }

  /**
   * 根据ID获取组信息
   * @param id 组ID
   * @returns 组信息
   */
  async getGroup(id: number): Promise<RedmineGroup> {
    const response = await this.client.get<{ group: RedmineGroup }>(`/groups/${id}.json`);
    return response.data.group;
  }

  /**
   * 创建组
   * @param name 组名称
   * @returns 创建的组信息
   */
  async createGroup(name: string): Promise<RedmineGroup> {
    const response = await this.client.post<{ group: RedmineGroup }>('/groups.json', {
      group: { name },
    });
    return response.data.group;
  }

  /**
   * 更新组
   * @param id 组ID
   * @param options 组更新选项
   */
  async updateGroup(id: number, options: { name?: string; user_ids?: number[] }): Promise<void> {
    await this.client.put(`/groups/${id}.json`, {
      group: options,
    });
  }

  /**
   * 删除组
   * @param id 组ID
   */
  async deleteGroup(id: number): Promise<void> {
    await this.client.delete(`/groups/${id}.json`);
  }

  /**
   * 添加用户到组
   * @param id 组ID
   * @param userId 用户ID
   */
  async addUserToGroup(id: number, userId: number): Promise<void> {
    await this.client.post(`/groups/${id}/users.json`, { user_id: userId });
  }

  /**
   * 从组中移除用户
   * @param id 组ID
   * @param userId 用户ID
   */
  async removeUserFromGroup(id: number, userId: number): Promise<void> {
    await this.client.delete(`/groups/${id}/users/${userId}.json`);
  }

  // 查询相关 API
  /**
   * 获取查询列表
   * @param options 查询选项
   * @returns 查询列表
   */
  async listQueries(options: { project_id?: number } = {}): Promise<{ queries: RedmineQuery[] }> {
    const params = new URLSearchParams();
    if (options.project_id !== undefined) {
      params.append('project_id', options.project_id.toString());
    }

    const response = await this.client.get<{ queries: RedmineQuery[] }>(`/queries.json?${params.toString()}`);
    return response.data;
  }

  /**
   * 根据ID获取查询信息
   * @param id 查询ID
   * @returns 查询信息
   */
  async getQuery(id: number): Promise<RedmineQuery> {
    const response = await this.client.get<{ query: RedmineQuery }>(`/queries/${id}.json`);
    return response.data.query;
  }

  // 新闻相关 API
  /**
   * 获取新闻列表
   * @param options 查询选项
   * @returns 新闻列表
   */
  async listNews(options: { project_id?: number } = {}): Promise<{ news: RedmineNews[] }> {
    const params = new URLSearchParams();
    if (options.project_id !== undefined) {
      params.append('project_id', options.project_id.toString());
    }

    const response = await this.client.get<{ news: RedmineNews[] }>(`/news.json?${params.toString()}`);
    return response.data;
  }

  /**
   * 根据ID获取新闻信息
   * @param id 新闻ID
   * @returns 新闻信息
   */
  async getNews(id: number): Promise<RedmineNews> {
    const response = await this.client.get<{ news: RedmineNews }>(`/news/${id}.json`);
    return response.data.news;
  }

  /**
   * 创建新闻
   * @param projectId 项目ID
   * @param options 新闻创建选项
   * @returns 创建的新闻信息
   */
  async createNews(projectId: number, options: { title: string; description: string; summary?: string }): Promise<RedmineNews> {
    const response = await this.client.post<{ news: RedmineNews }>(`/projects/${projectId}/news.json`, {
      news: options,
    });
    return response.data.news;
  }

  /**
   * 更新新闻
   * @param id 新闻ID
   * @param options 新闻更新选项
   */
  async updateNews(id: number, options: { title?: string; description?: string; summary?: string }): Promise<void> {
    await this.client.put(`/news/${id}.json`, {
      news: options,
    });
  }

  /**
   * 删除新闻
   * @param id 新闻ID
   */
  async deleteNews(id: number): Promise<void> {
    await this.client.delete(`/news/${id}.json`);
  }

  // Wiki相关 API
  /**
   * 获取Wiki页面
   * @param projectId 项目ID
   * @param pageTitle 页面标题
   * @param options 查询选项
   * @returns Wiki页面信息
   */
  async getWikiPage(projectId: number, pageTitle: string, options: { version?: number; include?: string[] } = {}): Promise<RedmineWikiPage> {
    const params = new URLSearchParams();
    if (options.version !== undefined) {
      params.append('version', options.version.toString());
    }
    if (options.include !== undefined) {
      options.include.forEach(include => params.append('include', include));
    }

    const response = await this.client.get<{ wiki_page: RedmineWikiPage }>(
      `/projects/${projectId}/wiki/${pageTitle}.json?${params.toString()}`
    );
    return response.data.wiki_page;
  }

  /**
   * 获取项目Wiki页面列表
   * @param projectId 项目ID
   * @returns Wiki页面列表
   */
  async listWikiPages(projectId: number): Promise<{ wiki_pages: RedmineWikiPage[] }> {
    const response = await this.client.get<{ wiki_pages: RedmineWikiPage[] }>(`/projects/${projectId}/wiki/index.json`);
    return response.data;
  }

  /**
   * 创建Wiki页面
   * @param projectId 项目ID
   * @param pageTitle 页面标题
   * @param options Wiki页面创建选项
   * @returns 创建的Wiki页面信息
   */
  async createWikiPage(projectId: number, pageTitle: string, options: CreateWikiPageOptions): Promise<RedmineWikiPage> {
    const response = await this.client.post<{ wiki_page: RedmineWikiPage }>(`/projects/${projectId}/wiki/${pageTitle}.json`, {
      wiki_page: options,
    });
    return response.data.wiki_page;
  }

  /**
   * 更新Wiki页面
   * @param projectId 项目ID
   * @param pageTitle 页面标题
   * @param options Wiki页面更新选项
   */
  async updateWikiPage(projectId: number, pageTitle: string, options: UpdateWikiPageOptions): Promise<void> {
    await this.client.put(`/projects/${projectId}/wiki/${pageTitle}.json`, {
      wiki_page: options,
    });
  }

  /**
   * 删除Wiki页面
   * @param projectId 项目ID
   * @param pageTitle 页面标题
   */
  async deleteWikiPage(projectId: number, pageTitle: string): Promise<void> {
    await this.client.delete(`/projects/${projectId}/wiki/${pageTitle}.json`);
  }

  // 文件上传
  /**
   * 上传文件
   * @param file 文件对象
   * @returns 上传结果，包含token
   */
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
  /**
   * 获取活动列表
   * @param options 查询选项
   * @returns 活动列表及分页信息
   */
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

  /**
   * 获取搜索结果
   * @param options 搜索选项
   * @returns 搜索结果
   */
  async search(options: { q: string; project_id?: number; issues?: boolean; news?: boolean; documents?: boolean; changesets?: boolean; wiki_pages?: boolean; messages?: boolean; limit?: number; offset?: number; all_words?: boolean; titles_only?: boolean; open_issues?: boolean; attachments?: boolean }): Promise<{ total_count: number; offset: number; limit: number; results: Array<{ type: string; id: number; title: string; url: string; description?: string; datetime?: string }> }> {
    const params = new URLSearchParams();
    Object.entries(options).forEach(([key, value]) => {
      if (value !== undefined) {
        params.append(key, value.toString());
      }
    });

    const response = await this.client.get<{ total_count: number; offset: number; limit: number; results: Array<{ type: string; id: number; title: string; url: string; description?: string; datetime?: string }> }>(
      `/search.json?${params.toString()}`
    );
    return response.data;
  }
}