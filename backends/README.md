# Redminer Backend Service

这是 Redminer 项目的后端服务，用于导出本周已解决的 issue 及其详情信息。

## 功能特性

- 导出本周已解决的 issue 及其详情信息（包括工时等）
- 定时任务：每周五下午5点自动导出本周已解决的 issue
- 提供 REST API 接口手动触发导出
- 导出格式为 Excel，包含 issue 的所有详细信息

## 安装依赖

```bash
pnpm install
```

## 环境配置

复制 `.env.example` 文件为 `.env`，并填入你的 Redmine 配置：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
# Redmine API 配置
REDMINE_BASE_URL=http://your-redmine-url.com
REDMINE_API_KEY=your-api-key-here

# 应用配置
PORT=3000
NODE_ENV=development
```

## 运行服务

### 开发模式

```bash
pnpm run start:dev
```

### 生产模式

```bash
pnpm run build
pnpm run start:prod
```

## API 接口

### 1. 导出本周已解决的 issue

**请求方式**: GET  
**接口路径**: `/export/resolved-issues-this-week`  
**查询参数**:
- `outputPath` (可选): 自定义输出文件路径

**响应示例**:
```json
{
  "success": true,
  "message": "成功导出 5 个已解决的 issue",
  "filePath": "/path/to/exports/resolved-issues-2023-11-24.xlsx",
  "downloadUrl": "/export/download?path=%2Fpath%2Fto%2Fexports%2Fresolved-issues-2023-11-24.xlsx"
}
```

### 2. 下载导出的文件

**请求方式**: GET  
**接口路径**: `/export/download`  
**查询参数**:
- `path`: 文件路径（URL 编码）

### 3. 健康检查

**请求方式**: GET  
**接口路径**: `/health`  

**响应示例**:
```json
{
  "status": "ok",
  "message": "Redminer Backend Service is running"
}
```

## 导出文件格式

导出的 Excel 文件包含以下列：

| 列名 | 描述 |
|------|------|
| Redmine No. | Issue ID |
| Project | 所属项目 |
| Tracker | Issue 跟踪器类型 |
| Description | Issue 标题 |
| Priority | Issue 优先级 |
| 总预估工时 (Redmine上预估工时) | 预估工时数 |
| 预估工时 (Redmine上预估工时) | 预估工时数 |
| 系数工时 | 系数工时 |
| Need Impact Analysis | 是否需要影响分析 |
| Is Study Issue | 是否为学习问题 |
| Seniority | 开发者级别 |
| Reopened Developer | 重新打开的开发者 |
| Assignee | 负责人 |
| Due Date | 计划截止日期 |
| Start Date | 计划开始日期 |
| Resolved Date | 解决日期 |

## 定时任务

系统配置了两个定时任务：

1. **导出本周已解决的 issue**
   - 执行时间：每周五下午5点
   - 时区：Asia/Shanghai
   - 输出路径：`exports/weekly-resolved-issues-YYYY-MM-DD.xlsx`

2. **检查并创建导出目录**
   - 执行时间：每天凌晨1点
   - 时区：Asia/Shanghai
   - 功能：确保导出目录存在，不存在则创建

## 项目结构

```
src/
├── app.controller.ts          # 应用控制器
├── app.module.ts             # 应用模块
├── app.service.ts            # 应用服务
├── export/                   # 导出模块
│   ├── export.controller.ts  # 导出控制器
│   ├── export.module.ts      # 导出模块
│   └── export.service.ts     # 导出服务
└── tasks/                    # 任务模块
    ├── tasks.module.ts       # 任务模块
    └── tasks.service.ts      # 任务服务
```

## 开发说明

### 添加新的导出功能

1. 在 `src/export/export.service.ts` 中添加新的导出方法
2. 在 `src/export/export.controller.ts` 中添加对应的 API 接口
3. 如果需要定时执行，在 `src/tasks/tasks.service.ts` 中添加定时任务

### 添加新的定时任务

1. 在 `src/tasks/tasks.service.ts` 中添加新的定时任务方法
2. 使用 `@Cron()` 装饰器定义执行时间
3. 在 `src/tasks/tasks.module.ts` 中确保模块正确导入

## 许可证

MIT
