# Redminer API 文档

## 概述

Redminer API 是基于 RESTful 架构设计的 API，提供与 Redmine 项目管理系统的集成功能。本文档详细描述了 API 的端点、请求参数、响应格式和错误处理。

## 基础信息

- **Base URL**: `https://api.redminer.example.com`
- **API 版本**: v1
- **认证方式**: API Key
- **数据格式**: JSON

## 认证

所有 API 请求都需要在请求头中包含 API Key：

```
Authorization: Bearer YOUR_API_KEY
```

## 通用响应格式

### 成功响应

```json
{
  "success": true,
  "data": {
    // 具体数据内容
  },
  "message": "操作成功"
}
```

### 错误响应

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "错误描述",
    "details": "详细错误信息"
  }
}
```

## API 端点

### 1. 配置管理

#### 获取所有配置

```http
GET /api/v1/configs
```

**响应示例**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "baseUrl": "https://redmine.example.com",
      "name": "示例 Redmine",
      "isActive": true,
      "createdAt": "2023-01-01T00:00:00Z",
      "updatedAt": "2023-01-01T00:00:00Z"
    }
  ]
}
```

#### 创建配置

```http
POST /api/v1/configs
```

**请求体**:
```json
{
  "baseUrl": "https://redmine.example.com",
  "apiKey": "your-api-key",
  "secretKey": "your-secret-key",
  "name": "示例 Redmine",
  "isActive": true
}
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "baseUrl": "https://redmine.example.com",
    "name": "示例 Redmine",
    "isActive": true,
    "createdAt": "2023-01-01T00:00:00Z",
    "updatedAt": "2023-01-01T00:00:00Z"
  },
  "message": "配置创建成功"
}
```

#### 更新配置

```http
PUT /api/v1/configs/:id
```

**请求体**:
```json
{
  "baseUrl": "https://updated-redmine.example.com",
  "apiKey": "updated-api-key",
  "name": "更新的 Redmine",
  "isActive": false
}
```

#### 删除配置

```http
DELETE /api/v1/configs/:id
```

#### 测试配置连接

```http
POST /api/v1/configs/:id/test
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "connected": true,
    "version": "5.0.0",
    "responseTime": 150
  },
  "message": "连接测试成功"
}
```

### 2. 用户管理

#### 获取用户列表

```http
GET /api/v1/users?configId=1&page=1&limit=20
```

**查询参数**:
- `configId`: 配置 ID (必需)
- `page`: 页码 (默认: 1)
- `limit`: 每页数量 (默认: 20)
- `search`: 搜索关键词 (可选)

**响应示例**:
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": 1,
        "redmineId": 123,
        "login": "admin",
        "firstname": "Admin",
        "lastname": "User",
        "mail": "admin@example.com",
        "createdOn": "2023-01-01T00:00:00Z",
        "lastLoginOn": "2023-01-01T00:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "totalPages": 5
    }
  }
}
```

#### 获取用户详情

```http
GET /api/v1/users/:id?configId=1
```

#### 创建用户

```http
POST /api/v1/users
```

**请求体**:
```json
{
  "configId": 1,
  "login": "newuser",
  "firstname": "New",
  "lastname": "User",
  "mail": "newuser@example.com",
  "password": "password123"
}
```

#### 更新用户

```http
PUT /api/v1/users/:id
```

#### 删除用户

```http
DELETE /api/v1/users/:id
```

### 3. 项目管理

#### 获取项目列表

```http
GET /api/v1/projects?configId=1&page=1&limit=20
```

**查询参数**:
- `configId`: 配置 ID (必需)
- `page`: 页码 (默认: 1)
- `limit`: 每页数量 (默认: 20)
- `search`: 搜索关键词 (可选)
- `status`: 项目状态 (可选)

**响应示例**:
```json
{
  "success": true,
  "data": {
    "projects": [
      {
        "id": 1,
        "redmineId": 456,
        "name": "示例项目",
        "identifier": "example-project",
        "description": "这是一个示例项目",
        "status": 1,
        "is_public": true,
        "createdOn": "2023-01-01T00:00:00Z",
        "updatedOn": "2023-01-01T00:00:00Z",
        "_count": {
          "issues": 10
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 50,
      "totalPages": 3
    }
  }
}
```

#### 获取项目详情

```http
GET /api/v1/projects/:id?configId=1
```

#### 创建项目

```http
POST /api/v1/projects
```

**请求体**:
```json
{
  "configId": 1,
  "name": "新项目",
  "identifier": "new-project",
  "description": "这是一个新项目",
  "is_public": true
}
```

#### 更新项目

```http
PUT /api/v1/projects/:id
```

#### 删除项目

```http
DELETE /api/v1/projects/:id
```

### 4. 问题管理

#### 获取问题列表

```http
GET /api/v1/issues?configId=1&projectId=1&page=1&limit=20
```

**查询参数**:
- `configId`: 配置 ID (必需)
- `projectId`: 项目 ID (可选)
- `page`: 页码 (默认: 1)
- `limit`: 每页数量 (默认: 20)
- `search`: 搜索关键词 (可选)
- `statusId`: 状态 ID (可选)
- `priorityId`: 优先级 ID (可选)
- `assignedToId`: 分配给用户 ID (可选)

**响应示例**:
```json
{
  "success": true,
  "data": {
    "issues": [
      {
        "id": 1,
        "redmineId": 789,
        "subject": "示例问题",
        "description": "这是一个示例问题",
        "projectId": 1,
        "project": {
          "name": "示例项目",
          "identifier": "example-project"
        },
        "tracker": { "id": 1, "name": "Bug" },
        "status": { "id": 1, "name": "新建" },
        "priority": { "id": 2, "name": "正常" },
        "author": {
          "id": 1,
          "name": "Admin User"
        },
        "assigned_to": {
          "id": 1,
          "name": "Admin User"
        },
        "startDate": "2023-01-01",
        "dueDate": "2023-01-10",
        "doneRatio": 50,
        "estimatedHours": 8,
        "spentHours": 4,
        "createdOn": "2023-01-01T00:00:00Z",
        "updatedOn": "2023-01-01T00:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "totalPages": 5
    }
  }
}
```

#### 获取问题详情

```http
GET /api/v1/issues/:id?configId=1
```

#### 创建问题

```http
POST /api/v1/issues
```

**请求体**:
```json
{
  "configId": 1,
  "projectId": 1,
  "subject": "新问题",
  "description": "这是一个新问题",
  "trackerId": 1,
  "statusId": 1,
  "priorityId": 2,
  "assignedToId": 1,
  "startDate": "2023-01-01",
  "dueDate": "2023-01-10",
  "estimatedHours": 8
}
```

#### 更新问题

```http
PUT /api/v1/issues/:id
```

#### 删除问题

```http
DELETE /api/v1/issues/:id
```

#### 添加问题备注

```http
POST /api/v1/issues/:id/notes
```

**请求体**:
```json
{
  "configId": 1,
  "notes": "这是一个问题备注"
}
```

### 5. 时间跟踪

#### 获取时间条目列表

```http
GET /api/v1/time_entries?configId=1&issueId=1&page=1&limit=20
```

**查询参数**:
- `configId`: 配置 ID (必需)
- `issueId`: 问题 ID (可选)
- `projectId`: 项目 ID (可选)
- `userId`: 用户 ID (可选)
- `from`: 开始日期 (可选)
- `to`: 结束日期 (可选)

#### 创建时间条目

```http
POST /api/v1/time_entries
```

**请求体**:
```json
{
  "configId": 1,
  "issueId": 1,
  "projectId": 1,
  "spentOn": "2023-01-01",
  "hours": 4,
  "activityId": 1,
  "comments": "工作内容描述"
}
```

### 6. 统计报告

#### 获取项目统计

```http
GET /api/v1/reports/projects/:id/stats?configId=1
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "totalIssues": 100,
    "openIssues": 30,
    "closedIssues": 70,
    "totalHours": 800,
    "issuesByStatus": [
      { "status": "新建", "count": 30 },
      { "status": "进行中", "count": 20 },
      { "status": "已解决", "count": 30 },
      { "status": "已关闭", "count": 20 }
    ],
    "issuesByPriority": [
      { "priority": "低", "count": 20 },
      { "priority": "正常", "count": 50 },
      { "priority": "高", "count": 25 },
      { "priority": "紧急", "count": 5 }
    ]
  }
}
```

#### 获取用户工作量统计

```http
GET /api/v1/reports/users/:id/workload?configId=1&from=2023-01-01&to=2023-01-31
```

## 错误代码

| 错误代码 | HTTP状态码 | 描述 |
|---------|-----------|------|
| INVALID_REQUEST | 400 | 请求参数无效 |
| UNAUTHORIZED | 401 | 未授权访问 |
| FORBIDDEN | 403 | 禁止访问 |
| NOT_FOUND | 404 | 资源不存在 |
| CONFLICT | 409 | 资源冲突 |
| VALIDATION_ERROR | 422 | 数据验证失败 |
| RATE_LIMIT_EXCEEDED | 429 | 请求频率超限 |
| INTERNAL_ERROR | 500 | 服务器内部错误 |
| SERVICE_UNAVAILABLE | 503 | 服务不可用 |
| REDMINE_API_ERROR | 502 | Redmine API 错误 |

## 限制

- 请求频率限制: 每分钟 100 次请求
- 单次请求最大数据量: 10MB
- 批量操作最大数量: 100 条记录

## SDK 和工具

### JavaScript/TypeScript SDK

```bash
npm install @redminer/sdk
```

```typescript
import { RedminerClient } from '@redminer/sdk';

const client = new RedminerClient({
  apiKey: 'your-api-key',
  baseUrl: 'https://api.redminer.example.com'
});

// 获取项目列表
const projects = await client.projects.list({ configId: 1 });

// 创建问题
const issue = await client.issues.create({
  configId: 1,
  projectId: 1,
  subject: '新问题',
  description: '这是一个新问题'
});
```

### CLI 工具

```bash
npm install -g @redminer/cli

# 配置 API 密钥
redminer config set apiKey your-api-key

# 获取项目列表
redminer projects list --config-id 1

# 创建问题
redminer issues create --config-id 1 --project-id 1 --subject "新问题"
```

## 更新日志

### v1.0.0 (2023-01-01)

- 初始版本发布
- 支持配置、用户、项目、问题管理
- 支持时间跟踪
- 支持基本统计报告

### v1.1.0 (2023-02-01)

- 添加批量操作 API
- 添加高级搜索功能
- 优化性能和错误处理

### v1.2.0 (2023-03-01)

- 添加 Webhook 支持
- 添加更多统计报告
- 改进 API 文档

## 支持

如有问题或建议，请通过以下方式联系我们：

- 邮箱: support@redminer.example.com
- 文档: https://docs.redminer.example.com
- 问题反馈: https://github.com/redminer/api/issues