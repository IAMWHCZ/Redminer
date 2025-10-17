# Redminer Monorepo

这是一个基于 Turbo 的 monorepo，包含浏览器扩展、后端服务和移动端应用。

## 项目结构

- `apps/admin` - 独立的管理平台（React + TypeScript）
- `apps/plugins` - 浏览器扩展项目（React + TypeScript）
- `apps/mobile` - 移动端应用（Ionic React + Capacitor）
- `backends` - NestJS 后端服务
- `packages` - 共享代码和配置
  - `packages/types` - 共享类型定义
  - `packages/utils` - 共享工具方法
  - `packages/config` - 共享配置文件

## 开发环境设置

### 安装依赖

```bash
# 安装所有工作空间的依赖
pnpm install
```

### 开发命令

```bash
# 启动所有项目的开发服务器
pnpm dev

# 构建所有项目
pnpm build

# 清理所有项目的构建产物
pnpm clean

# 格式化所有项目的代码
pnpm format

# 检查所有项目的代码规范
pnpm lint
```

### 单独运行项目

```bash
# 启动管理平台开发服务器
pnpm --filter admin dev

# 启动浏览器扩展开发服务器
pnpm --filter redminer@browser-plugin dev

# 启动移动端应用开发服务器
pnpm --filter @redminer/mobile dev

# 启动后端服务开发服务器
pnpm --filter @redminer/backends start:dev

# 构建管理平台
pnpm --filter admin build

# 构建浏览器扩展
pnpm --filter redminer@browser-plugin build

# 构建移动端应用
pnpm --filter @redminer/mobile build

# 构建后端服务
pnpm --filter @redminer/backends build

# 在 Android 设备上运行移动端应用
pnpm --filter @redminer/mobile android

# 在 iOS 设备上运行移动端应用
pnpm --filter @redminer/mobile ios
```

### 快捷脚本

```bash
# 启动管理平台开发服务器
pnpm dev:admin

# 启动浏览器扩展开发服务器
pnpm dev:plugins

# 启动移动端应用开发服务器
pnpm dev:mobile

# 构建管理平台
pnpm build:admin

# 构建浏览器扩展
pnpm build:plugins

# 构建移动端应用
pnpm build:mobile

# 在 Android 设备上运行移动端应用
pnpm android

# 在 iOS 设备上运行移动端应用
pnpm ios
```

## 共享配置

项目使用 `packages/config` 包中的共享配置：

- TypeScript 配置
- ESLint 配置
- Prettier 配置

## 共享类型和工具

### @redminer/types

包含项目中使用的所有类型定义：

- Redmine 配置类型
- 用户、项目、问题等实体类型
- API 请求和响应类型
- 状态管理类型

### @redminer/utils

提供常用的工具方法：

- API 工具函数（创建实例、测试连接等）
- 日期处理函数（格式化、计算等）
- 验证函数（配置验证、表单验证等）
- 颜色工具函数（状态颜色、优先级颜色等）
- 格式化函数（文件大小、数字、百分比等）
- 存储工具函数（localStorage、sessionStorage 管理）
- 翻译工具函数（国际化支持）

### 使用示例

```typescript
// 导入类型
import { RedmineConfig, User, Issue } from '@redminer/types';

// 导入工具函数
import { 
  createApiInstance, 
  formatDate, 
  getStatusColor,
  saveRedmineConfigs,
  getTranslation
} from '@redminer/utils';

// 使用示例
const config: RedmineConfig = {
  id: 1,
  baseUrl: 'https://redmine.example.com',
  apiKey: 'your-api-key',
  // ...
};

const api = createApiInstance(config);
const formattedDate = formatDate(new Date());
const statusColor = getStatusColor('新建');
saveRedmineConfigs([config]);
const saveText = getTranslation('common.save', 'zh-CN');
```

## 路径别名

- `@` - 指向当前项目的 `src` 目录
- `@redminer/*` - 指向 `packages/*` 目录

## 开发工作流

1. 在 `packages` 目录中创建共享代码和类型定义
2. 在 `apps/admin`、`apps/plugins`、`apps/mobile` 和 `backends` 中使用 `@redminer/*` 引用共享代码
3. 使用 `pnpm dev` 启动所有项目的开发服务器
4. 使用 `pnpm build` 构建所有项目
5. 使用 `pnpm lint` 检查代码规范
6. 使用 `pnpm format` 格式化代码

## Turbo 缓存

Turbo 会自动缓存构建结果，只有发生变化的文件才会重新构建，大大提高了构建速度。