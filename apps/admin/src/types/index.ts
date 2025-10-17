export interface RedmineConfig {
  id: number;
  baseUrl: string;
  apiKey: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Dashboard {
  totalProjects: number;
  totalIssues: number;
  resolvedIssuesThisWeek: number;
  pendingIssues: number;
  recentActivities: Activity[];
}

export interface Activity {
  id: number;
  type: string;
  description: string;
  createdAt: string;
}

export interface User {
  id: number;
  redmineId: number;
  login: string;
  firstname: string;
  lastname: string;
  mail: string;
  createdOn: string;
  lastLoginOn?: string;
}

export interface Project {
  id: number;
  redmineId: number;
  name: string;
  identifier: string;
  description?: string;
  status: number;
  createdAt: string;
  updatedAt: string;
  _count?: {
    issues: number;
  };
}

export interface Issue {
  id: number;
  redmineId: number;
  subject: string;
  description?: string;
  projectId: number;
  project?: {
    name: string;
  };
  statusId: number;
  statusName: string;
  priorityId: number;
  priorityName: string;
  assignedToId?: number;
  assignedTo?: {
    firstname: string;
    lastname: string;
  };
  authorId: number;
  author?: {
    firstname: string;
    lastname: string;
  };
  createdOn: string;
  updatedOn: string;
}