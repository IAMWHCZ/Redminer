# Redminer 开发指南

## 快速开始

### 环境要求

- Node.js 18+ 
- pnpm 8+
- Git

### 安装步骤

1. 克隆仓库
   ```bash
   git clone https://github.com/your-org/redminer.git
   cd redminer
   ```

2. 安装依赖
   ```bash
   pnpm install
   ```

3. 配置环境变量
   ```bash
   cp .env.example .env
   # 编辑 .env 文件，添加必要的配置
   ```

4. 启动开发服务器
   ```bash
   pnpm dev
   ```

## 项目结构

请参考 [项目架构文档](./ARCHITECTURE.md) 了解详细的项目结构。

## 开发工作流

### 1. 功能开发流程

1. 创建功能分支
   ```bash
   git checkout -b feature/new-feature
   ```

2. 开发功能
   - 在 `packages/types` 中定义相关类型
   - 在 `packages/utils` 中添加必要的工具函数
   - 在后端服务中实现 API 端点
   - 在前端应用中实现用户界面

3. 测试功能
   ```bash
   # 运行单元测试
   pnpm test
   
   # 运行类型检查
   pnpm lint
   ```

4. 提交代码
   ```bash
   git add .
   pnpm commit
   ```

5. 推送并创建 PR
   ```bash
   git push origin feature/new-feature
   ```

### 2. 共享代码开发

#### 添加新类型

在 `packages/types/src/index.ts` 中添加新类型：

```typescript
// 示例：添加新实体类型
export interface NewEntity {
  id: number;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

// 示例：添加新 API 请求类型
export interface CreateNewEntityRequest {
  name: string;
  description?: string;
}

// 示例：添加新 API 响应类型
export interface NewEntityResponse {
  success: boolean;
  data?: NewEntity;
  error?: string;
}
```

#### 添加新工具函数

在 `packages/utils/src/` 中创建新文件或在现有文件中添加函数：

```typescript
// 示例：在 packages/utils/src/example.ts 中添加新工具函数
import { NewEntity } from '@redminer/types';

/**
 * 创建新实体的工具函数
 * @param data 实体数据
 * @returns 创建的实体
 */
export function createNewEntity(data: Omit<NewEntity, 'id' | 'createdAt' | 'updatedAt'>): NewEntity {
  const now = new Date().toISOString();
  return {
    id: Date.now(),
    ...data,
    createdAt: now,
    updatedAt: now
  };
}

/**
 * 验证实体数据
 * @param data 实体数据
 * @returns 验证结果
 */
export function validateNewEntity(data: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (!data.name || typeof data.name !== 'string') {
    errors.push('名称是必需的，且必须是字符串');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}
```

然后在 `packages/utils/src/index.ts` 中导出新函数：

```typescript
export * from './example';
```

### 3. 在应用中使用共享代码

```typescript
// 在应用中导入类型
import { NewEntity, CreateNewEntityRequest } from '@redminer/types';

// 在应用中导入工具函数
import { createNewEntity, validateNewEntity } from '@redminer/utils';

// 使用示例
const entityData = {
  name: '示例实体',
  description: '这是一个示例实体'
};

const validation = validateNewEntity(entityData);
if (validation.isValid) {
  const entity = createNewEntity(entityData);
  console.log('创建的实体:', entity);
} else {
  console.error('验证失败:', validation.errors);
}
```

## 调试技巧

### 1. 前端调试

- 使用浏览器开发者工具调试 Web 应用
- 使用 React DevTools 调试 React 组件
- 使用 Redux DevTools 调试状态管理

### 2. 后端调试

- 使用 VS Code 调试器调试 NestJS 应用
- 添加日志输出调试代码
- 使用 API 测试工具 (如 Postman) 测试 API

### 3. 移动端调试

- 使用 Chrome DevTools 调试移动端 Web 视图
- 使用 Android Studio / Xcode 调试原生部分
- 使用 Capacitor CLI 进行实时调试

## 常见问题

### 1. 依赖问题

**问题**: 安装依赖时出现版本冲突
**解决方案**: 
```bash
# 清理缓存
pnpm store prune

# 删除 node_modules 和 pnpm-lock.yaml
rm -rf node_modules pnpm-lock.yaml

# 重新安装
pnpm install
```

### 2. 构建问题

**问题**: 构建失败，提示类型错误
**解决方案**:
```bash
# 检查类型
pnpm type-check

# 格式化代码
pnpm format

# 检查代码规范
pnpm lint
```

### 3. API 问题

**问题**: API 请求失败
**解决方案**:
1. 检查后端服务是否正常运行
2. 检查 API 端点是否正确
3. 检查请求参数是否正确
4. 检查网络连接

## 性能优化

### 1. 前端优化

- 使用 React.memo 优化组件渲染
- 使用 useMemo 和 useCallback 优化计算和函数
- 使用代码分割减少初始加载时间
- 优化图片和资源加载

### 2. 后端优化

- 使用数据库索引优化查询
- 实现缓存机制
- 使用分页减少数据传输
- 优化 API 响应结构

### 3. 移动端优化

- 优化应用启动时间
- 减少内存使用
- 优化网络请求
- 使用原生组件提高性能

## 部署指南

### 1. 管理平台部署

```bash
# 构建应用
pnpm --filter admin build

# 部署到静态文件服务器
# 将 apps/admin/dist 目录的内容部署到服务器
```

### 2. 浏览器扩展部署

```bash
# 构建扩展
pnpm --filter redminer@browser-plugin build

# 打包扩展
# 将 apps/plugins/dist 目录的内容打包为 zip 文件
# 上传到浏览器扩展商店
```

### 3. 移动端应用部署

```bash
# 构建 Android 应用
pnpm --filter @redminer/mobile build:android

# 构建 iOS 应用
pnpm --filter @redminer/mobile build:ios

# 上传到应用商店
```

### 4. 后端服务部署

```bash
# 构建应用
pnpm --filter @redminer/backends build

# 部署到服务器
# 将 backends/dist 目录的内容部署到服务器
# 配置环境变量和数据库连接
```

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

请确保：
- 代码符合项目的代码规范
- 添加了必要的测试
- 更新了相关文档

## 资源链接

- [项目架构文档](./ARCHITECTURE.md)
- [API 文档](./API.md)
- [组件库文档](./COMPONENTS.md)
- [部署指南](./DEPLOYMENT.md)