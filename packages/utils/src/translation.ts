import { Translations } from '@redminer/types';

// 默认中文翻译
const zhCN: Translations = {
  // 通用
  'common.save': '保存',
  'common.cancel': '取消',
  'common.delete': '删除',
  'common.edit': '编辑',
  'common.add': '添加',
  'common.search': '搜索',
  'common.loading': '加载中...',
  'common.confirm': '确认',
  'common.success': '成功',
  'common.error': '错误',
  'common.warning': '警告',
  'common.info': '信息',
  'common.ok': '确定',
  'common.yes': '是',
  'common.no': '否',
  'common.close': '关闭',
  'common.back': '返回',
  'common.next': '下一步',
  'common.previous': '上一步',
  'common.submit': '提交',
  'common.reset': '重置',
  'common.refresh': '刷新',
  'common.view': '查看',
  'common.download': '下载',
  'common.upload': '上传',
  'common.filter': '筛选',
  'common.sort': '排序',
  'common.settings': '设置',
  'common.help': '帮助',
  'common.about': '关于',
  'common.version': '版本',
  'common.language': '语言',
  'common.theme': '主题',
  'common.logout': '退出登录',
  'common.login': '登录',
  'common.register': '注册',
  'common.profile': '个人资料',
  'common.password': '密码',
  'common.username': '用户名',
  'common.email': '邮箱',
  'common.phone': '电话',
  'common.address': '地址',
  'common.description': '描述',
  'common.name': '名称',
  'common.title': '标题',
  'common.content': '内容',
  'common.date': '日期',
  'common.time': '时间',
  'common.status': '状态',
  'common.priority': '优先级',
  'common.type': '类型',
  'common.category': '分类',
  'common.tag': '标签',
  'common.comment': '评论',
  'common.attachment': '附件',
  'common.link': '链接',
  'common.url': 'URL',
  'common.id': 'ID',
  'common.created': '创建时间',
  'common.updated': '更新时间',
  'common.author': '作者',
  'common.assignee': '指派给',
  'common.project': '项目',
  'common.issue': '问题',
  'common.task': '任务',
  'common.bug': '缺陷',
  'common.feature': '功能',
  'common.support': '支持',
  'common.user': '用户',
  'common.group': '用户组',
  'common.role': '角色',
  'common.permission': '权限',
  'common.activity': '活动',
  'common.news': '新闻',
  'common.wiki': 'Wiki',
  'common.document': '文档',
  'common.file': '文件',
  'common.folder': '文件夹',
  'common.size': '大小',
  'common.duration': '持续时间',
  'common.progress': '进度',
  'common.percentage': '百分比',
  'common.hours': '小时',
  'common.days': '天',
  'common.weeks': '周',
  'common.months': '月',
  'common.years': '年',
  
  // Redmine相关
  'redmine.config.title': 'Redmine配置',
  'redmine.config.baseUrl': '服务器地址',
  'redmine.config.apiKey': 'API密钥',
  'redmine.config.secretKey': '密钥',
  'redmine.config.testConnection': '测试连接',
  'redmine.config.add': '添加配置',
  'redmine.config.edit': '编辑配置',
  'redmine.config.delete': '删除配置',
  'redmine.config.active': '激活配置',
  'redmine.config.inactive': '未激活',
  'redmine.config.validation.baseUrl': '请输入有效的服务器地址',
  'redmine.config.validation.apiKey': '请输入API密钥',
  'redmine.config.test.success': '连接成功',
  'redmine.config.test.failed': '连接失败',
  
  // 问题状态
  'issue.status.new': '新建',
  'issue.status.inProgress': '进行中',
  'issue.status.resolved': '已解决',
  'issue.status.feedback': '反馈',
  'issue.status.closed': '已关闭',
  'issue.status.rejected': '已拒绝',
  
  // 优先级
  'issue.priority.low': '低',
  'issue.priority.normal': '正常',
  'issue.priority.high': '高',
  'issue.priority.urgent': '紧急',
  'issue.priority.immediate': '立即',
  
  // 跟踪器
  'issue.tracker.bug': '缺陷',
  'issue.tracker.feature': '功能',
  'issue.tracker.support': '支持',
  'issue.tracker.task': '任务',
  
  // 项目状态
  'project.status.active': '开启',
  'project.status.closed': '关闭',
  'project.status.archived': '归档',
  
  // 错误信息
  'error.network': '网络错误',
  'error.server': '服务器错误',
  'error.unauthorized': '未授权',
  'error.forbidden': '禁止访问',
  'error.notFound': '未找到',
  'error.timeout': '请求超时',
  'error.unknown': '未知错误',
  'error.validation': '验证失败',
  'error.required': '必填字段',
  'error.invalid': '无效输入',
  'error.duplicate': '重复数据',
  'error.limit': '超出限制',
  'error.storage': '存储空间不足',
  
  // 成功信息
  'success.saved': '保存成功',
  'success.deleted': '删除成功',
  'success.updated': '更新成功',
  'success.created': '创建成功',
  'success.uploaded': '上传成功',
  'success.downloaded': '下载成功',
  'success.imported': '导入成功',
  'success.exported': '导出成功',
  'success.copied': '复制成功',
  'success.moved': '移动成功',
  'success.sent': '发送成功',
  'success.received': '接收成功',
  
  // 确认信息
  'confirm.delete': '确定要删除吗？',
  'confirm.save': '确定要保存吗？',
  'confirm.cancel': '确定要取消吗？',
  'confirm.logout': '确定要退出登录吗？',
  'confirm.reset': '确定要重置吗？',
  'confirm.clear': '确定要清空吗？',
  'confirm.refresh': '确定要刷新吗？',
  'confirm.reload': '确定要重新加载吗？',
  'confirm.close': '确定要关闭吗？',
  'confirm.exit': '确定要退出吗？'
};

// 默认英文翻译
const enUS: Translations = {
  // 通用
  'common.save': 'Save',
  'common.cancel': 'Cancel',
  'common.delete': 'Delete',
  'common.edit': 'Edit',
  'common.add': 'Add',
  'common.search': 'Search',
  'common.loading': 'Loading...',
  'common.confirm': 'Confirm',
  'common.success': 'Success',
  'common.error': 'Error',
  'common.warning': 'Warning',
  'common.info': 'Info',
  'common.ok': 'OK',
  'common.yes': 'Yes',
  'common.no': 'No',
  'common.close': 'Close',
  'common.back': 'Back',
  'common.next': 'Next',
  'common.previous': 'Previous',
  'common.submit': 'Submit',
  'common.reset': 'Reset',
  'common.refresh': 'Refresh',
  'common.view': 'View',
  'common.download': 'Download',
  'common.upload': 'Upload',
  'common.filter': 'Filter',
  'common.sort': 'Sort',
  'common.settings': 'Settings',
  'common.help': 'Help',
  'common.about': 'About',
  'common.version': 'Version',
  'common.language': 'Language',
  'common.theme': 'Theme',
  'common.logout': 'Logout',
  'common.login': 'Login',
  'common.register': 'Register',
  'common.profile': 'Profile',
  'common.password': 'Password',
  'common.username': 'Username',
  'common.email': 'Email',
  'common.phone': 'Phone',
  'common.address': 'Address',
  'common.description': 'Description',
  'common.name': 'Name',
  'common.title': 'Title',
  'common.content': 'Content',
  'common.date': 'Date',
  'common.time': 'Time',
  'common.status': 'Status',
  'common.priority': 'Priority',
  'common.type': 'Type',
  'common.category': 'Category',
  'common.tag': 'Tag',
  'common.comment': 'Comment',
  'common.attachment': 'Attachment',
  'common.link': 'Link',
  'common.url': 'URL',
  'common.id': 'ID',
  'common.created': 'Created',
  'common.updated': 'Updated',
  'common.author': 'Author',
  'common.assignee': 'Assignee',
  'common.project': 'Project',
  'common.issue': 'Issue',
  'common.task': 'Task',
  'common.bug': 'Bug',
  'common.feature': 'Feature',
  'common.support': 'Support',
  'common.user': 'User',
  'common.group': 'Group',
  'common.role': 'Role',
  'common.permission': 'Permission',
  'common.activity': 'Activity',
  'common.news': 'News',
  'common.wiki': 'Wiki',
  'common.document': 'Document',
  'common.file': 'File',
  'common.folder': 'Folder',
  'common.size': 'Size',
  'common.duration': 'Duration',
  'common.progress': 'Progress',
  'common.percentage': 'Percentage',
  'common.hours': 'Hours',
  'common.days': 'Days',
  'common.weeks': 'Weeks',
  'common.months': 'Months',
  'common.years': 'Years',
  
  // Redmine相关
  'redmine.config.title': 'Redmine Configuration',
  'redmine.config.baseUrl': 'Server URL',
  'redmine.config.apiKey': 'API Key',
  'redmine.config.secretKey': 'Secret Key',
  'redmine.config.testConnection': 'Test Connection',
  'redmine.config.add': 'Add Configuration',
  'redmine.config.edit': 'Edit Configuration',
  'redmine.config.delete': 'Delete Configuration',
  'redmine.config.active': 'Active',
  'redmine.config.inactive': 'Inactive',
  'redmine.config.validation.baseUrl': 'Please enter a valid server URL',
  'redmine.config.validation.apiKey': 'Please enter an API key',
  'redmine.config.test.success': 'Connection successful',
  'redmine.config.test.failed': 'Connection failed',
  
  // 问题状态
  'issue.status.new': 'New',
  'issue.status.inProgress': 'In Progress',
  'issue.status.resolved': 'Resolved',
  'issue.status.feedback': 'Feedback',
  'issue.status.closed': 'Closed',
  'issue.status.rejected': 'Rejected',
  
  // 优先级
  'issue.priority.low': 'Low',
  'issue.priority.normal': 'Normal',
  'issue.priority.high': 'High',
  'issue.priority.urgent': 'Urgent',
  'issue.priority.immediate': 'Immediate',
  
  // 跟踪器
  'issue.tracker.bug': 'Bug',
  'issue.tracker.feature': 'Feature',
  'issue.tracker.support': 'Support',
  'issue.tracker.task': 'Task',
  
  // 项目状态
  'project.status.active': 'Active',
  'project.status.closed': 'Closed',
  'project.status.archived': 'Archived',
  
  // 错误信息
  'error.network': 'Network Error',
  'error.server': 'Server Error',
  'error.unauthorized': 'Unauthorized',
  'error.forbidden': 'Forbidden',
  'error.notFound': 'Not Found',
  'error.timeout': 'Request Timeout',
  'error.unknown': 'Unknown Error',
  'error.validation': 'Validation Error',
  'error.required': 'Required Field',
  'error.invalid': 'Invalid Input',
  'error.duplicate': 'Duplicate Data',
  'error.limit': 'Exceeded Limit',
  'error.storage': 'Insufficient Storage',
  
  // 成功信息
  'success.saved': 'Saved Successfully',
  'success.deleted': 'Deleted Successfully',
  'success.updated': 'Updated Successfully',
  'success.created': 'Created Successfully',
  'success.uploaded': 'Uploaded Successfully',
  'success.downloaded': 'Downloaded Successfully',
  'success.imported': 'Imported Successfully',
  'success.exported': 'Exported Successfully',
  'success.copied': 'Copied Successfully',
  'success.moved': 'Moved Successfully',
  'success.sent': 'Sent Successfully',
  'success.received': 'Received Successfully',
  
  // 确认信息
  'confirm.delete': 'Are you sure you want to delete?',
  'confirm.save': 'Are you sure you want to save?',
  'confirm.cancel': 'Are you sure you want to cancel?',
  'confirm.logout': 'Are you sure you want to logout?',
  'confirm.reset': 'Are you sure you want to reset?',
  'confirm.clear': 'Are you sure you want to clear?',
  'confirm.refresh': 'Are you sure you want to refresh?',
  'confirm.reload': 'Are you sure you want to reload?',
  'confirm.close': 'Are you sure you want to close?',
  'confirm.exit': 'Are you sure you want to exit?'
};

// 所有翻译
const translations: Record<string, Translations> = {
  'zh-CN': zhCN,
  'en-US': enUS
};

// 获取翻译
export function getTranslation(key: string, language: string = 'zh-CN'): string {
  const lang = language in translations ? language : 'zh-CN';
  const langTranslations = translations[lang];
  
  if (!langTranslations || !langTranslations[key]) {
    // 如果当前语言没有翻译，尝试使用英文
    const enTranslations = translations['en-US'];
    if (enTranslations && enTranslations[key]) {
      return enTranslations[key] as string;
    }
    
    // 如果都没有，返回键名
    return key;
  }
  
  return langTranslations[key] as string;
}

// 获取所有翻译
export function getTranslations(language: string = 'zh-CN'): Translations {
  return translations[language] || translations['zh-CN'];
}

// 添加翻译
export function addTranslations(language: string, newTranslations: Translations): void {
  if (!translations[language]) {
    translations[language] = {};
  }
  
  Object.assign(translations[language], newTranslations);
}

// 支持的语言列表
export function getSupportedLanguages(): Array<{ code: string; name: string }> {
  return [
    { code: 'zh-CN', name: '简体中文' },
    { code: 'en-US', name: 'English' }
  ];
}