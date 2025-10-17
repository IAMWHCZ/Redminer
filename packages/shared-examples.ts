import { RedmineConfig, User, Project, Issue } from '@redminer/types';
import { 
  createApiInstance, 
  testApiConnection, 
  validateRedmineConfig,
  formatDate,
  formatDateTime,
  getStatusColor,
  getPriorityColor,
  saveRedmineConfigs,
  getActiveConfig,
  getTranslation
} from '@redminer/utils';

// 示例：使用共享类型定义
const exampleConfig: RedmineConfig = {
  id: 1,
  baseUrl: 'https://redmine.example.com',
  apiKey: 'your-api-key',
  secretKey: 'your-secret-key',
  isActive: true,
  createdAt: '2023-01-01T00:00:00Z',
  updatedAt: '2023-01-01T00:00:00Z'
};

const exampleUser: User = {
  id: 1,
  redmineId: 123,
  login: 'admin',
  firstname: 'Admin',
  lastname: 'User',
  mail: 'admin@example.com',
  createdOn: '2023-01-01T00:00:00Z',
  lastLoginOn: '2023-01-01T00:00:00Z',
  api_key: 'user-api-key'
};

const exampleProject: Project = {
  id: 1,
  redmineId: 456,
  name: '示例项目',
  identifier: 'example-project',
  description: '这是一个示例项目',
  status: 1,
  is_public: true,
  inherit_members: true,
  homepage: 'https://example.com',
  createdOn: '2023-01-01T00:00:00Z',
  updatedOn: '2023-01-01T00:00:00Z',
  _count: {
    issues: 10
  }
};

const exampleIssue: Issue = {
  id: 1,
  redmineId: 789,
  subject: '示例问题',
  description: '这是一个示例问题',
  projectId: 1,
  project: {
    name: '示例项目',
    identifier: 'example-project'
  },
  tracker: { id: 1, name: 'Bug' },
  status: { id: 1, name: '新建' },
  priority: { id: 2, name: '正常' },
  author: exampleUser,
  assigned_to: exampleUser,
  start_date: '2023-01-01',
  due_date: '2023-01-10',
  done_ratio: 50,
  estimated_hours: 8,
  spent_hours: 4,
  createdOn: '2023-01-01T00:00:00Z',
  updatedOn: '2023-01-01T00:00:00Z'
};

// 示例：使用API工具函数
async function exampleApiUsage() {
  // 验证配置
  const errors = validateRedmineConfig(exampleConfig);
  if (Object.keys(errors).length > 0) {
    console.error('配置验证失败:', errors);
    return;
  }
  
  // 测试连接
  const testResult = await testApiConnection(exampleConfig);
  if (!testResult.success) {
    console.error('连接测试失败:', testResult.message);
    return;
  }
  
  // 创建API实例
  const api = createApiInstance(exampleConfig);
  
  // 使用API实例进行请求
  try {
    // 这里可以添加具体的API调用
    console.log('API实例创建成功');
  } catch (error) {
    console.error('API请求失败:', error);
  }
}

// 示例：使用日期工具函数
function exampleDateUsage() {
  const now = new Date();
  const formattedDate = formatDate(now, 'yyyy-MM-dd');
  const formattedDateTime = formatDateTime(now, 'zh-CN');
  
  console.log('格式化日期:', formattedDate);
  console.log('格式化日期时间:', formattedDateTime);
}

// 示例：使用颜色工具函数
function exampleColorUsage() {
  const statusColor = getStatusColor('新建');
  const priorityColor = getPriorityColor('高');
  
  console.log('状态颜色:', statusColor);
  console.log('优先级颜色:', priorityColor);
}

// 示例：使用存储工具函数
function exampleStorageUsage() {
  // 保存配置
  saveRedmineConfigs([exampleConfig]);
  
  // 获取当前激活的配置
  const activeConfig = getActiveConfig();
  console.log('当前激活的配置:', activeConfig);
}

// 示例：使用翻译工具函数
function exampleTranslationUsage() {
  const saveText = getTranslation('common.save', 'zh-CN');
  const cancelText = getTranslation('common.cancel', 'en-US');
  
  console.log('中文翻译:', saveText);
  console.log('英文翻译:', cancelText);
}

// 导出示例函数
export {
  exampleConfig,
  exampleUser,
  exampleProject,
  exampleIssue,
  exampleApiUsage,
  exampleDateUsage,
  exampleColorUsage,
  exampleStorageUsage,
  exampleTranslationUsage
};