import { format, formatDistanceToNow, parseISO, isValid } from 'date-fns';
import { zhCN, enUS } from 'date-fns/locale';

// 格式化日期
export function formatDate(date: string | Date, formatStr: string = 'yyyy-MM-dd', locale: 'zh-CN' | 'en-US' = 'zh-CN'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  
  if (!isValid(dateObj)) {
    return '';
  }

  const localeObj = locale === 'zh-CN' ? zhCN : enUS;
  return format(dateObj, formatStr, { locale: localeObj });
}

// 格式化日期时间
export function formatDateTime(date: string | Date, locale: 'zh-CN' | 'en-US' = 'zh-CN'): string {
  return formatDate(date, 'yyyy-MM-dd HH:mm:ss', locale);
}

// 格式化相对时间（如"2小时前"）
export function formatRelativeTime(date: string | Date, locale: 'zh-CN' | 'en-US' = 'zh-CN'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  
  if (!isValid(dateObj)) {
    return '';
  }

  const localeObj = locale === 'zh-CN' ? zhCN : enUS;
  return formatDistanceToNow(dateObj, { 
    addSuffix: true, 
    locale: localeObj 
  });
}

// 格式化短日期（如"2023-12-25"）
export function formatShortDate(date: string | Date): string {
  return formatDate(date, 'yyyy-MM-dd');
}

// 格式化短时间（如"14:30"）
export function formatShortTime(date: string | Date): string {
  return formatDate(date, 'HH:mm');
}

// 计算两个日期之间的天数差
export function daysBetween(date1: string | Date, date2: string | Date): number {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
  
  if (!isValid(d1) || !isValid(d2)) {
    return 0;
  }
  
  const diffTime = Math.abs(d1.getTime() - d2.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

// 检查日期是否过期
export function isOverdue(date: string | Date): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  
  if (!isValid(dateObj)) {
    return false;
  }
  
  return dateObj < new Date();
}

// 获取今天的开始时间
export function getStartOfDay(date: Date = new Date()): Date {
  const newDate = new Date(date);
  newDate.setHours(0, 0, 0, 0);
  return newDate;
}

// 获取今天的结束时间
export function getEndOfDay(date: Date = new Date()): Date {
  const newDate = new Date(date);
  newDate.setHours(23, 59, 59, 999);
  return newDate;
}

// 获取本周的开始时间（周一）
export function getStartOfWeek(date: Date = new Date()): Date {
  const newDate = new Date(date);
  const day = newDate.getDay();
  const diff = newDate.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(newDate.setDate(diff));
}

// 获取本周的结束时间（周日）
export function getEndOfWeek(date: Date = new Date()): Date {
  const startOfWeek = getStartOfWeek(date);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  return endOfWeek;
}

// 获取本月的开始时间
export function getStartOfMonth(date: Date = new Date()): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

// 获取本月的结束时间
export function getEndOfMonth(date: Date = new Date()): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}