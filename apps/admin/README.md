# Redmine 管理平台

这是 Redmine 管理平台的前端应用，提供对 Redmine 项目的管理和监控功能。

## 功能特性

- 用户认证和授权
- 仪表板概览
- 用户管理
- 项目管理
- 问题跟踪
- 系统设置

## 技术栈

- React 18
- TypeScript
- Vite
- Ant Design
- React Router
- Axios

## 开发环境设置

1. 安装依赖：
   ```bash
   pnpm install
   ```

2. 启动开发服务器：
   ```bash
   pnpm dev
   ```

3. 构建生产版本：
   ```bash
   pnpm build
   ```

## 项目结构

```
src/
├── components/  # 可复用组件
├── pages/       # 页面组件
├── services/    # API 服务
├── types/       # TypeScript 类型定义
├── hooks/       # 自定义 Hooks
├── utils/       # 工具函数
├── assets/      # 静态资源
└── App.tsx      # 主应用组件
```

## 环境变量

创建 `.env.local` 文件并配置以下变量：

```
VITE_API_URL=http://localhost:3000
```

## 部署

应用构建后生成的静态文件位于 `dist` 目录，可以部署到任何静态文件服务器。