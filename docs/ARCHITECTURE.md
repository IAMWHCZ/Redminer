# Redminer 项目架构文档

## 概述

Redminer 是一个基于 monorepo 架构的项目，包含浏览器扩展、后端服务和移动端应用，用于与 Redmine 项目管理系统进行集成。

## 项目结构

```
redminer/
├── apps/                    # 应用程序
│   ├── admin/              # 独立的管理平台
│   ├── plugins/            # 浏览器扩展
│   └── mobile/             # 移动端应用
├── backends/               # 后端服务
├── packages/               # 共享代码包
│   ├── types/              # 类型定义
│   ├── utils/              # 工具方法
│   └── config/             # 配置文件
├── docs/                   # 项目文档
├── pnpm-workspace.yaml     # PNPM 工作空间配置
├── turbo.json              # Turbo 构建配置
└── package.json            # 根项目配置
```

## 各部分详细说明

### 应用程序 (apps/)

#### 管理平台 (apps/admin)

- **技术栈**: React + TypeScript + Vite
- **功能**: 独立的管理平台，用于管理 Redmine 配置、用户和项目
- **特点**: 
  - 完整的用户界面
  - 独立的部署方式
  - 与后端 API 集成

#### 浏览器扩展 (apps/plugins)

- **技术栈**: React + TypeScript + Webpack
- **功能**: 浏览器扩展，用于在浏览器中集成 Redmine 功能
- **特点**:
  - 浏览器原生 API 集成
  - 内容脚本和后台脚本
  - 与网页交互

#### 移动端应用 (apps/mobile)

- **技术栈**: Ionic React + Capacitor + TypeScript
- **功能**: 移动端应用，提供 Redmine 的移动访问
- **特点**:
  - 跨平台支持 (iOS/Android)
  - 原生设备功能访问
  - 离线数据同步

### 后端服务 (backends/)

- **技术栈**: NestJS + TypeScript + Prisma
- **功能**: 提供统一的 API 服务，处理业务逻辑和数据持久化
- **特点**:
  - RESTful API
  - 数据库集成
  - 身份验证和授权
  - 与 Redmine API 集成

### 共享代码包 (packages/)

#### 类型定义 (packages/types)

- **功能**: 定义项目中使用的所有 TypeScript 类型
- **内容**:
  - 实体类型 (User, Project, Issue 等)
  - API 请求和响应类型
  - 配置类型
  - 状态管理类型

#### 工具方法 (packages/utils)

- **功能**: 提供通用的工具函数
- **内容**:
  - API 工具函数
  - 日期处理函数
  - 验证函数
  - 颜色工具函数
  - 格式化函数
  - 存储工具函数
  - 翻译工具函数

#### 配置文件 (packages/config)

- **功能**: 提供共享的配置文件
- **内容**:
  - TypeScript 配置
  - ESLint 配置
  - Prettier 配置
  - 构建配置

## 依赖关系

```
apps/admin ──┐
apps/plugins ──┤
apps/mobile ──┤───> packages/types ───┐
backends ────┘                      │
                                     │
                                     ├───> packages/utils
                                     │
                                     │
packages/config <─────────────────────┘
```

- 所有应用程序和后端服务都依赖于 `packages/types` 和 `packages/utils`
- 所有包都使用 `packages/config` 中的共享配置
- 应用程序通过后端服务提供的 API 访问数据

## 数据流

1. **用户交互**: 用户通过前端应用 (admin/plugins/mobile) 进行交互
2. **API 请求**: 前端应用向后端服务发送 API 请求
3. **业务处理**: 后端服务处理业务逻辑，与数据库交互
4. **Redmine 集成**: 后端服务与 Redmine API 进行集成
5. **数据返回**: 后端服务将处理结果返回给前端应用

## 开发工作流

1. **设置开发环境**: 安装依赖，配置环境变量
2. **开发新功能**:
   - 在 `packages/types` 中定义相关类型
   - 在 `packages/utils` 中添加必要的工具函数
   - 在后端服务中实现 API 端点
   - 在前端应用中实现用户界面
3. **测试**: 运行单元测试和集成测试
4. **构建**: 使用 Turbo 构建所有项目
5. **部署**: 部署各个应用到相应的环境

## 部署架构

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Admin Web  │     │  Browser    │     │  Mobile     │
│   Platform  │     │  Extension  │     │   App       │
└─────┬───────┘     └─────┬───────┘     └─────┬───────┘
      │                   │                   │
      └───────────────────┼───────────────────┘
                          │
                  ┌───────┴───────┐
                  │  Backend API  │
                  └───────┬───────┘
                          │
                  ┌───────┴───────┐
                  │   Database    │
                  └───────────────┘
```

## 未来扩展

1. **微服务架构**: 将后端服务拆分为多个微服务
2. **实时通信**: 添加 WebSocket 支持实时更新
3. **离线支持**: 增强移动端应用的离线功能
4. **多租户**: 支持多个 Redmine 实例
5. **插件系统**: 添加插件系统支持扩展功能