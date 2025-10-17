import { RedmineConfig, ValidationError } from '@redminer/types';

// 验证Redmine配置
export function validateRedmineConfig(config: Partial<RedmineConfig>): ValidationError {
  const errors: ValidationError = {};

  if (!config.baseUrl) {
    errors.baseUrl = '请输入Redmine服务器地址';
  } else if (!isValidUrl(config.baseUrl)) {
    errors.baseUrl = '请输入有效的URL';
  }

  if (!config.apiKey) {
    errors.apiKey = '请输入API密钥';
  }

  return errors;
}

// 验证URL格式
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// 验证邮箱格式
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// 验证是否为空值
export function isEmpty(value: any): boolean {
  if (value === null || value === undefined) {
    return true;
  }
  
  if (typeof value === 'string') {
    return value.trim() === '';
  }
  
  if (Array.isArray(value)) {
    return value.length === 0;
  }
  
  if (typeof value === 'object') {
    return Object.keys(value).length === 0;
  }
  
  return false;
}

// 验证数字范围
export function isInRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max;
}

// 验证字符串长度
export function isValidLength(value: string, min: number, max: number): boolean {
  return value.length >= min && value.length <= max;
}

// 验证必填字段
export function validateRequired(value: any, fieldName: string): string | null {
  if (isEmpty(value)) {
    return `${fieldName}不能为空`;
  }
  return null;
}

// 验证对象字段
export function validateObject(obj: any, rules: Record<string, (value: any) => string | null>): Record<string, string> {
  const errors: Record<string, string> = {};
  
  for (const [field, validator] of Object.entries(rules)) {
    const error = validator(obj[field]);
    if (error) {
      errors[field] = error;
    }
  }
  
  return errors;
}