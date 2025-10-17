# Redmine Mobile

基于 Ionic React 的 Redmine 移动端应用。

## 功能特点

- 基于 Ionic React 和 Capacitor 的跨平台移动应用
- 现代化的移动端 UI 设计
- 支持任务管理和项目跟踪
- 多语言支持（中文/英文）
- 响应式设计，适配各种屏幕尺寸

## 开发环境设置

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
pnpm run dev
```

### 构建项目

```bash
pnpm run build
```

### 运行在移动设备

```bash
# Android
pnpm run android

# iOS
pnpm run ios

# 同步资源
pnpm run sync
```

## 项目结构

```
src/
├── components/      # 可复用组件
│   └── Tabs.tsx     # 底部导航组件
├── pages/           # 页面组件
│   ├── Tab1.tsx     # 首页
│   ├── Tab2.tsx     # 任务列表
│   └── Tab3.tsx     # 设置页面
├── theme/           # 主题样式
│   └── variables.css
├── App.tsx          # 主应用组件
├── main.tsx         # 应用入口点
└── index.css        # 全局样式

public/              # 静态资源
capacitor.config.ts  # Capacitor 配置
```

## 功能说明

### 首页
- 显示欢迎信息
- 快速操作入口
- 连接到 Redmine 服务器

### 任务列表
- 查看所有任务
- 按状态和优先级筛选
- 下拉刷新和上拉加载更多

### 设置页面
- 配置 Redmine 服务器地址和 API 密钥
- 应用设置（通知、深色模式、语言）
- 保存和重置设置

## 开发计划

- [ ] 实现用户认证
- [ ] 添加任务创建和编辑功能
- [ ] 实现离线数据缓存
- [ ] 添加推送通知
- [ ] 优化性能和用户体验

## 许可证

MIT