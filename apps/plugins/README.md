# Redmine Browser Extension

一个基于 React + TypeScript + Vite 的 Redmine 浏览器插件。

## 功能特点

- 现代化的技术栈：React 19、TypeScript、Vite
- 支持弹出窗口、内容脚本和后台脚本
- 响应式设计，适配不同屏幕尺寸
- 多语言支持（中文/英文）
- 可扩展的架构，便于添加新功能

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

### 构建浏览器插件

```bash
pnpm run build:ext
```

## 项目结构

```
src/
├── App.tsx          # 主应用组件（弹出窗口）
├── App.css          # 主应用样式
├── main.tsx         # 应用入口点
├── background.ts    # 后台脚本
├── content.ts       # 内容脚本
├── hooks/           # 自定义 Hooks
│   ├── useRedmineConfig.ts
│   └── useTranslation.ts
├── locales/         # 国际化文件
│   ├── i18n.ts
│   ├── en.json
│   └── zh.json
└── components/      # 可复用组件

public/
├── manifest.json    # 插件配置文件
└── icons/           # 插件图标

scripts/
└── build-extension.js  # 构建脚本
```

## 安装插件

1. 运行 `pnpm run build:ext` 构建插件
2. 打开 Chrome 浏览器，进入 `chrome://extensions/`
3. 开启"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择 `dist` 目录

## 使用说明

- 点击浏览器工具栏中的插件图标打开弹出窗口
- 配置 Redmine 服务器地址和 API 密钥
- 使用弹出窗口中的按钮打开 Redmine 网站
- 点击"设置"按钮配置更多选项

## 开发计划

- [ ] 添加更多配置选项
- [ ] 实现数据同步功能
- [ ] 添加更多内容脚本功能
- [ ] 优化UI/UX设计

## 许可证

MIT
