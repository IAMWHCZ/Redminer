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
}

export interface RedmineProject {
  id: number;
  name: string;
  identifier: string;
  description: string;
  created_on: string;
  updated_on: string;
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
}

export interface CreateTimeEntryOptions {
  issue_id?: number;
  project_id?: number;
  spent_on: string;
  hours: number;
  activity_id: number;
  comments: string;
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