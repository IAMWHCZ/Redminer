# @redminer/utils

Redmine项目的共享工具方法包。

## 安装

```bash
pnpm add @redminer/utils
```

## 使用

```typescript
import { 
  createApiInstance, 
  formatDate, 
  getStatusColor, 
  validateRedmineConfig,
  saveRedmineConfigs,
  getTranslation 
} from '@redminer/utils';
import { RedmineConfig } from '@redminer/types';

// API相关
const config: RedmineConfig = {
  baseUrl: 'https://redmine.example.com',
  apiKey: 'your-api-key'
};
const api = createApiInstance(config);

// 日期格式化
const formattedDate = formatDate(new Date(), 'yyyy-MM-dd');

// 颜色工具
const statusColor = getStatusColor('进行中');

// 验证工具
const errors = validateRedmineConfig(config);

// 存储工具
saveRedmineConfigs([config]);

// 翻译工具
const translatedText = getTranslation('common.save', 'zh-CN');
```

## 工具函数

### API工具 (`api.ts`)

- `createApiInstance(config)` - 创建API实例
- `testApiConnection(config)` - 测试API连接
- `validateRedmineConfig(config)` - 验证Redmine配置
- `apiRequest(api, method, url, data, config)` - 通用API请求方法

### 日期工具 (`date.ts`)

- `formatDate(date, formatStr, locale)` - 格式化日期
- `formatDateTime(date, locale)` - 格式化日期时间
- `formatRelativeTime(date, locale)` - 格式化相对时间
- `formatShortDate(date)` - 格式化短日期
- `formatShortTime(date)` - 格式化短时间
- `daysBetween(date1, date2)` - 计算两个日期之间的天数差
- `isOverdue(date)` - 检查日期是否过期
- `getStartOfDay(date)` - 获取今天的开始时间
- `getEndOfDay(date)` - 获取今天的结束时间
- `getStartOfWeek(date)` - 获取本周的开始时间（周一）
- `getEndOfWeek(date)` - 获取本周的结束时间（周日）
- `getStartOfMonth(date)` - 获取本月的开始时间
- `getEndOfMonth(date)` - 获取本月的结束时间

### 验证工具 (`validation.ts`)

- `validateRedmineConfig(config)` - 验证Redmine配置
- `isValidUrl(url)` - 验证URL格式
- `isValidEmail(email)` - 验证邮箱格式
- `isEmpty(value)` - 验证是否为空值
- `isInRange(value, min, max)` - 验证数字范围
- `isValidLength(value, min, max)` - 验证字符串长度
- `validateRequired(value, fieldName)` - 验证必填字段
- `validateObject(obj, rules)` - 验证对象字段

### 颜色工具 (`color.ts`)

- `getStatusColor(status)` - 根据状态获取颜色
- `getPriorityColor(priority)` - 根据优先级获取颜色
- `getProgressColor(doneRatio)` - 根据完成百分比获取颜色
- `getDueDateColor(dueDate)` - 根据是否过期获取颜色
- `getTrackerColor(tracker)` - 根据跟踪器获取颜色
- `getProjectStatusColor(status)` - 根据项目状态获取颜色
- `getRandomColor()` - 获取随机颜色
- `stringToColor(str)` - 根据字符串生成颜色

### 格式化工具 (`format.ts`)

- `formatFileSize(bytes)` - 格式化文件大小
- `formatNumber(num)` - 格式化数字（添加千位分隔符）
- `formatPercentage(value, decimals)` - 格式化百分比
- `formatHours(hours)` - 格式化时长（小时）
- `truncateText(text, maxLength, suffix)` - 截断文本
- `capitalize(str)` - 首字母大写
- `camelToKebab(str)` - 驼峰命名转短横线命名
- `kebabToCamel(str)` - 短横线命名转驼峰命名
- `generateRandomString(length)` - 生成随机字符串
- `deepClone(obj)` - 深拷贝对象
- `debounce(func, wait)` - 防抖函数
- `throttle(func, wait)` - 节流函数

### 存储工具 (`storage.ts`)

- `saveRedmineConfigs(configs)` - 保存Redmine配置列表
- `getRedmineConfigs()` - 获取Redmine配置列表
- `saveActiveConfig(config)` - 保存当前激活的Redmine配置
- `getActiveConfig()` - 获取当前激活的Redmine配置
- `saveUserSettings(settings)` - 保存用户设置
- `getUserSettings()` - 获取用户设置
- `saveLanguage(language)` - 保存语言设置
- `getLanguage()` - 获取语言设置
- `saveTheme(theme)` - 保存主题设置
- `getTheme()` - 获取主题设置
- `clearAllStorage()` - 清除所有存储数据
- `isLocalStorageAvailable()` - 检查本地存储是否可用
- `saveToSessionStorage(key, value)` - 保存到会话存储
- `getFromSessionStorage(key)` - 从会话存储获取
- `removeFromSessionStorage(key)` - 从会话存储移除

### 翻译工具 (`translation.ts`)

- `getTranslation(key, language)` - 获取翻译
- `getTranslations(language)` - 获取所有翻译
- `addTranslations(language, newTranslations)` - 添加翻译
- `getSupportedLanguages()` - 支持的语言列表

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