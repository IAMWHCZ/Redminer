// Redmine配置相关类型
export interface RedmineConfig {
  id?: number;
  baseUrl: string;
  apiKey: string;
  secretKey?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// 用户相关类型
export interface User {
  id: number;
  redmineId?: number;
  login: string;
  firstname: string;
  lastname: string;
  mail: string;
  createdOn?: string;
  lastLoginOn?: string;
  api_key?: string;
  custom_fields?: Array<{ id: number; name: string; value: string }>;
}

// 项目相关类型
export interface Project {
  id: number;
  redmineId?: number;
  name: string;
  identifier: string;
  description?: string;
  status?: number;
  is_public?: boolean;
  inherit_members?: boolean;
  homepage?: string;
  createdOn?: string;
  updatedOn?: string;
  enabled_modules?: Array<{ id: number; name: string }>;
  trackers?: Array<{ id: number; name: string }>;
  issue_categories?: Array<{ id: number; name: string; assigned_to?: User }>;
  _count?: {
    issues: number;
  };
}

// 问题/任务相关类型
export interface Issue {
  id: number;
  redmineId?: number;
  subject: string;
  description?: string;
  projectId: number;
  project?: {
    name: string;
    identifier: string;
  };
  tracker?: { id: number; name: string };
  status: { id: number; name: string };
  priority: { id: number; name: string };
  statusId?: number;
  statusName?: string;
  priorityId?: number;
  priorityName?: string;
  author: User;
  authorId?: number;
  assigned_to?: User;
  assignedToId?: number;
  assignedTo?: {
    firstname: string;
    lastname: string;
  };
  start_date?: string;
  due_date?: string;
  done_ratio: number;
  estimated_hours?: number;
  spent_hours?: number;
  createdOn?: string;
  updatedOn?: string;
  closed_on?: string;
  journals?: Array<{
    id: number;
    user: User;
    notes?: string;
    created_on: string;
    details?: Array<{ property: string; name: string; old_value: string; new_value: string }>;
  }>;
  watchers?: Array<User>;
  relations?: Array<{
    id: number;
    issue_id: number;
    issue_to_id: number;
    relation_type: string;
    delay?: number;
  }>;
  attachments?: Array<{
    id: number;
    filename: string;
    filesize: number;
    content_type: string;
    author: User;
    created_on: string;
    description?: string;
    content_url: string;
    thumbnail_url?: string;
  }>;
  custom_fields?: Array<{ id: number; name: string; value: string }>;
}

// 任务相关类型（移动端应用使用）
export interface Task {
  id: number;
  title: string;
  status: string;
  priority: string;
  project: string;
  assignee: string;
  updatedDate: string;
}

// 问题状态相关类型
export interface IssueStatus {
  id: number;
  name: string;
  is_default: boolean;
  is_closed: boolean;
}

// 跟踪器相关类型
export interface Tracker {
  id: number;
  name: string;
  default_status_id: number;
}

// 优先级相关类型
export interface Priority {
  id: number;
  name: string;
  is_default: boolean;
}

// 活动相关类型
export interface Activity {
  id: number;
  type: string;
  description: string;
  createdAt?: string;
  created_on?: string;
  author?: User;
  project?: Project;
  issue?: Issue;
  details?: string;
}

// 仪表板相关类型
export interface Dashboard {
  totalProjects: number;
  totalIssues: number;
  resolvedIssuesThisWeek: number;
  pendingIssues: number;
  highPriorityIssues?: number;
  totalUsers?: number;
  recentActivities: Activity[];
}

// 时间记录相关类型
export interface TimeEntry {
  id: number;
  project: Project;
  issue?: Issue;
  user: User;
  activity: { id: number; name: string };
  hours: number;
  comments: string;
  spent_on: string;
  created_on: string;
  updated_on: string;
  custom_fields?: Array<{ id: number; name: string; value: string }>;
}

// 版本相关类型
export interface Version {
  id: number;
  project: Project;
  name: string;
  description: string;
  status: string;
  sharing: string;
  created_on: string;
  updated_on: string;
  due_date?: string;
  effective_date?: string;
  custom_fields?: Array<{ id: number; name: string; value: string }>;
}

// 问题分类相关类型
export interface IssueCategory {
  id: number;
  project: Project;
  name: string;
  assigned_to?: User;
}

// 角色相关类型
export interface Role {
  id: number;
  name: string;
  permissions: string[];
  issues_visibility?: string;
  time_entries_visibility?: string;
  users_visibility?: string;
}

// 用户组相关类型
export interface Group {
  id: number;
  name: string;
  users?: User[];
}

// 成员关系相关类型
export interface Membership {
  id: number;
  project: Project;
  user?: User;
  group?: Group;
  roles: Role[];
}

// 查询相关类型
export interface Query {
  id: number;
  name: string;
  is_public: boolean;
  project_id?: number;
  user_id: number;
  filters: Record<string, any>;
  column_names: string[];
  sort_criteria: Array<[string, string]>;
}

// 新闻相关类型
export interface News {
  id: number;
  project: Project;
  author: User;
  title: string;
  summary: string;
  description: string;
  created_on: string;
  comments_count: number;
}

// Wiki页面相关类型
export interface WikiPage {
  id: number;
  title: string;
  content: string;
  version: number;
  author: User;
  comments?: string;
  created_on: string;
  updated_on: string;
  parent?: WikiPage;
}

// API请求相关类型
export interface ListOptions {
  limit?: number;
  offset?: number;
  sort?: string;
  include?: string[];
  status_id?: string | number;
  tracker_id?: string | number;
  project_id?: string | number;
  assigned_to_id?: string | number;
  [key: string]: any;
}

export interface CreateIssueOptions {
  project_id: number;
  subject: string;
  description?: string;
  status_id?: number;
  priority_id?: number;
  tracker_id?: number;
  assigned_to_id?: number;
  parent_issue_id?: number;
  start_date?: string;
  due_date?: string;
  estimated_hours?: number;
  custom_fields?: Array<{ id: number; value: string }>;
  watcher_user_ids?: number[];
  uploads?: Array<{ token: string; filename: string; content_type: string; description?: string }>;
}

export interface UpdateIssueOptions {
  subject?: string;
  description?: string;
  status_id?: number;
  priority_id?: number;
  tracker_id?: number;
  assigned_to_id?: number;
  parent_issue_id?: number;
  start_date?: string;
  due_date?: string;
  estimated_hours?: number;
  done_ratio?: number;
  custom_fields?: Array<{ id: number; value: string }>;
  watcher_user_ids?: number[];
  uploads?: Array<{ token: string; filename: string; content_type: string; description?: string }>;
}

export interface CreateTimeEntryOptions {
  issue_id?: number;
  project_id?: number;
  spent_on: string;
  hours: number;
  activity_id: number;
  comments: string;
  custom_fields?: Array<{ id: number; value: string }>;
}

export interface CreateProjectOptions {
  name: string;
  identifier: string;
  description?: string;
  homepage?: string;
  is_public?: boolean;
  parent_id?: number;
  inherit_members?: boolean;
  enabled_module_names?: string[];
  tracker_ids?: number[];
  issue_custom_field_ids?: number[];
}

export interface UpdateProjectOptions {
  name?: string;
  description?: string;
  homepage?: string;
  is_public?: boolean;
  parent_id?: number;
  inherit_members?: boolean;
  enabled_module_names?: string[];
  tracker_ids?: number[];
  issue_custom_field_ids?: number[];
}

// 验证错误相关类型
export interface ValidationError {
  baseUrl?: string;
  apiKey?: string;
  secretKey?: string;
  [key: string]: string | undefined;
}

// 测试结果相关类型
export interface TestResult {
  success: boolean;
  message: string;
}

// 国际化相关类型
export interface Translations {
  [key: string]: string | Record<string, unknown>;
}

// 应用设置相关类型
export interface AppSettings {
  pushNotifications: boolean;
  darkMode: boolean;
  language: string;
  [key: string]: boolean | string | number;
}