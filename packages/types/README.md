# @redminer/types

Redmine项目的共享类型定义包。

## 安装

```bash
pnpm add @redminer/types
```

## 使用

```typescript
import { RedmineConfig, User, Project, Issue } from '@redminer/types';

const config: RedmineConfig = {
  baseUrl: 'https://redmine.example.com',
  apiKey: 'your-api-key'
};

const user: User = {
  id: 1,
  login: 'admin',
  firstname: 'Admin',
  lastname: 'User',
  mail: 'admin@example.com'
};
```

## 类型定义

本包包含以下主要类型定义：

- `RedmineConfig` - Redmine配置
- `User` - 用户信息
- `Project` - 项目信息
- `Issue` - 问题/任务信息
- `Task` - 任务信息（移动端应用使用）
- `Activity` - 活动信息
- `Dashboard` - 仪表板信息
- `TimeEntry` - 时间记录
- `Version` - 版本信息
- `IssueStatus` - 问题状态
- `Tracker` - 跟踪器
- `Priority` - 优先级
- 以及其他相关类型

## 开发

```bash
# 安装依赖
pnpm install

# 开发模式（监听文件变化）
pnpm dev

# 构建
pnpm build

# 清理构建产物
pnpm clean
```

## 许可证

MIT