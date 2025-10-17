# @redminer/core

这个包提供了访问 Redmine API 的所有接口逻辑。

## 安装

```bash
pnpm add @redminer/core
```

## 使用方法

### 初始化客户端

```typescript
import { createRedmineClient } from '@redminer/core';

const client = createRedmineClient({
  baseUrl: 'https://your-redmine-instance.com',
  apiKey: 'your-api-key'
});
```

### 获取当前用户信息

```typescript
const user = await client.getCurrentUser();
console.log(user);
```

### 获取项目列表

```typescript
const projects = await client.listProjects({
  limit: 25,
  offset: 0
});
console.log(projects);
```

### 获取问题列表

```typescript
const issues = await client.listIssues({
  project_id: 1,
  status_id: 'open',
  limit: 25
});
console.log(issues);
```

### 创建新问题

```typescript
const newIssue = await client.createIssue({
  project_id: 1,
  subject: '新问题',
  description: '这是一个新问题的描述',
  tracker_id: 1,
  status_id: 1,
  priority_id: 2
});
console.log(newIssue);
```

### 更新问题

```typescript
await client.updateIssue(issueId, {
  subject: '更新后的问题标题',
  status_id: 2
});
```

### 记录时间

```typescript
const timeEntry = await client.createTimeEntry({
  issue_id: 1,
  spent_on: '2023-10-17',
  hours: 2.5,
  activity_id: 9,
  comments: '完成了部分工作'
});
console.log(timeEntry);
```

## API 参考

### 用户相关

- `getCurrentUser()` - 获取当前用户信息
- `getUser(id: number)` - 获取指定用户信息
- `listUsers(options?: ListOptions)` - 获取用户列表

### 项目相关

- `getProject(id: string | number)` - 获取指定项目信息
- `listProjects(options?: ListOptions)` - 获取项目列表

### 问题相关

- `getIssue(id: number)` - 获取指定问题信息
- `listIssues(options?: ListOptions)` - 获取问题列表
- `createIssue(options: CreateIssueOptions)` - 创建新问题
- `updateIssue(id: number, options: UpdateIssueOptions)` - 更新问题
- `deleteIssue(id: number)` - 删除问题

### 问题状态相关

- `listIssueStatuses()` - 获取问题状态列表

### 跟踪器相关

- `listTrackers()` - 获取跟踪器列表

### 优先级相关

- `listPriorities()` - 获取优先级列表

### 时间记录相关

- `getTimeEntry(id: number)` - 获取指定时间记录
- `listTimeEntries(options?: ListOptions)` - 获取时间记录列表
- `createTimeEntry(options: CreateTimeEntryOptions)` - 创建时间记录
- `updateTimeEntry(id: number, options: Partial<CreateTimeEntryOptions>)` - 更新时间记录
- `deleteTimeEntry(id: number)` - 删除时间记录

### 版本相关

- `getVersion(id: number)` - 获取指定版本信息
- `listVersions(projectId: number)` - 获取项目版本列表

### 文件上传

- `uploadFile(file: File)` - 上传文件

## 类型定义

详细的类型定义请参考 `src/types.ts` 文件。