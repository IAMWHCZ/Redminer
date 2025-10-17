export interface RedmineConfig {
  baseUrl: string;
  apiKey: string;
}

export interface RedmineUser {
  id: number;
  login: string;
  firstname: string;
  lastname: string;
  mail: string;
  created_on: string;
  last_login_on: string;
  api_key?: string;
  custom_fields?: Array<{ id: number; name: string; value: string }>;
}

export interface RedmineProject {
  id: number;
  name: string;
  identifier: string;
  description: string;
  created_on: string;
  updated_on: string;
  status?: number;
  is_public?: boolean;
  inherit_members?: boolean;
  homepage?: string;
  enabled_modules?: Array<{ id: number; name: string }>;
  trackers?: Array<{ id: number; name: string }>;
  issue_categories?: Array<{ id: number; name: string; assigned_to?: RedmineUser }>;
}

export interface RedmineIssue {
  id: number;
  project: RedmineProject;
  tracker: { id: number; name: string };
  status: { id: number; name: string };
  priority: { id: number; name: string };
  author: RedmineUser;
  assigned_to?: RedmineUser;
  subject: string;
  description: string;
  start_date?: string;
  due_date?: string;
  done_ratio: number;
  estimated_hours?: number;
  spent_hours: number;
  created_on: string;
  updated_on: string;
  closed_on?: string;
  journals?: Array<{
    id: number;
    user: RedmineUser;
    notes?: string;
    created_on: string;
    details?: Array<{ property: string; name: string; old_value: string; new_value: string }>;
  }>;
  watchers?: Array<RedmineUser>;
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
    author: RedmineUser;
    created_on: string;
    description?: string;
    content_url: string;
    thumbnail_url?: string;
  }>;
  custom_fields?: Array<{ id: number; name: string; value: string }>;
}

export interface RedmineIssueStatus {
  id: number;
  name: string;
  is_default: boolean;
  is_closed: boolean;
}

export interface RedmineTracker {
  id: number;
  name: string;
  default_status_id: number;
}

export interface RedminePriority {
  id: number;
  name: string;
  is_default: boolean;
}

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

export interface RedmineTimeEntry {
  id: number;
  project: RedmineProject;
  issue?: RedmineIssue;
  user: RedmineUser;
  activity: { id: number; name: string };
  hours: number;
  comments: string;
  spent_on: string;
  created_on: string;
  updated_on: string;
  custom_fields?: Array<{ id: number; name: string; value: string }>;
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

export interface RedmineVersion {
  id: number;
  project: RedmineProject;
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

export interface RedmineActivity {
  id: number;
  event: string;
  created_on: string;
  author: RedmineUser;
  project?: RedmineProject;
  issue?: RedmineIssue;
  details?: string;
}

export interface RedmineIssueCategory {
  id: number;
  project: RedmineProject;
  name: string;
  assigned_to?: RedmineUser;
}

export interface RedmineRole {
  id: number;
  name: string;
  permissions: string[];
  issues_visibility?: string;
  time_entries_visibility?: string;
  users_visibility?: string;
}

export interface RedmineGroup {
  id: number;
  name: string;
  users?: RedmineUser[];
}

export interface RedmineMembership {
  id: number;
  project: RedmineProject;
  user?: RedmineUser;
  group?: RedmineGroup;
  roles: RedmineRole[];
}

export interface RedmineQuery {
  id: number;
  name: string;
  is_public: boolean;
  project_id?: number;
  user_id: number;
  filters: Record<string, any>;
  column_names: string[];
  sort_criteria: Array<[string, string]>;
}

export interface RedmineNews {
  id: number;
  project: RedmineProject;
  author: RedmineUser;
  title: string;
  summary: string;
  description: string;
  created_on: string;
  comments_count: number;
}

export interface RedmineWikiPage {
  id: number;
  title: string;
  content: string;
  version: number;
  author: RedmineUser;
  comments?: string;
  created_on: string;
  updated_on: string;
  parent?: RedmineWikiPage;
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

export interface CreateVersionOptions {
  project_id: number;
  name: string;
  description?: string;
  status?: string;
  sharing?: string;
  due_date?: string;
  effective_date?: string;
  custom_fields?: Array<{ id: number; value: string }>;
}

export interface UpdateVersionOptions {
  name?: string;
  description?: string;
  status?: string;
  sharing?: string;
  due_date?: string;
  effective_date?: string;
  custom_fields?: Array<{ id: number; value: string }>;
}

export interface CreateIssueCategoryOptions {
  project_id: number;
  name: string;
  assigned_to_id?: number;
}

export interface UpdateIssueCategoryOptions {
  name?: string;
  assigned_to_id?: number;
}

export interface CreateMembershipOptions {
  user_id?: number;
  group_id?: number;
  role_ids: number[];
}

export interface UpdateMembershipOptions {
  role_ids: number[];
}

export interface CreateWikiPageOptions {
  title: string;
  content: string;
  comments?: string;
  parent_title?: string;
}

export interface UpdateWikiPageOptions {
  content: string;
  comments?: string;
}