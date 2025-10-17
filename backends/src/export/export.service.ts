import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createRedmineClient, RedmineClient, RedmineIssue, RedmineUser, RedmineTimeEntry } from '@redminer/core';
import * as ExcelJS from 'exceljs';
import { format, startOfWeek, endOfWeek, subWeeks, isWithinInterval } from 'date-fns';
import { zhCN } from 'date-fns/locale';

// 定义扩展的 Issue 详情类型
interface IssueWithDetails {
  id: number;
  subject: string;
  description: string;
  status: string;
  priority: string;
  tracker: string;
  project: string;
  author: string;
  assigned_to: string;
  created_on: string;
  updated_on: string;
  closed_on: string;
  start_date: string;
  due_date: string;
  done_ratio: number;
  estimated_hours: number;
  total_hours: number;
  time_entries_count: number;
  journals_count: number;
  watchers_count: number;
  attachments_count: number;
  custom_fields: string;
  time_entries: string;
  error?: string;
}

@Injectable()
export class ExportService {
  private readonly logger = new Logger(ExportService.name);
  private redmineClient: RedmineClient;

  constructor(private configService: ConfigService) {
    const baseUrl = this.configService.get<string>('REDMINE_BASE_URL');
    const apiKey = this.configService.get<string>('REDMINE_API_KEY');
    
    if (!baseUrl || !apiKey) {
      throw new Error('REDMINE_BASE_URL 和 REDMINE_API_KEY 必须在环境变量中设置');
    }
    
    this.redmineClient = createRedmineClient({
      baseUrl,
      apiKey,
    });
  }

  /**
   * 导出本周已解决的 issue 及其详情信息
   * @param outputPath 输出文件路径
   * @returns 导出结果
   */
  async exportResolvedIssuesThisWeek(outputPath: string): Promise<{ success: boolean; message: string; filePath?: string }> {
    try {
      this.logger.log('开始导出本周已解决的 issue...');
      
      // 获取本周的开始和结束日期（上周三到下周三）
      const today = new Date();
      const currentDayOfWeek = today.getDay(); // 0 = 周日, 1 = 周一, ..., 6 = 周六
      const daysSinceLastWednesday = (currentDayOfWeek + 4) % 7; // 计算距离上周三的天数
      const daysUntilNextWednesday = (7 - daysSinceLastWednesday) % 7; // 计算距离下周三的天数
      
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - daysSinceLastWednesday);
      weekStart.setHours(0, 0, 0, 0);
      
      const weekEnd = new Date(today);
      weekEnd.setDate(today.getDate() + daysUntilNextWednesday);
      weekEnd.setHours(23, 59, 59, 999);
      
      this.logger.log(`导出时间范围: ${format(weekStart, 'yyyy-MM-dd')} 至 ${format(weekEnd, 'yyyy-MM-dd')}`);
      
      // 获取已解决的 issue
      const resolvedIssues = await this.getResolvedIssues(weekStart, weekEnd);
      
      if (resolvedIssues.length === 0) {
        return {
          success: false,
          message: '本周没有已解决的 issue',
        };
      }
      
      this.logger.log(`找到 ${resolvedIssues.length} 个已解决的 issue`);
      
      // 获取每个 issue 的详细信息
      const issuesWithDetails = await this.getIssuesWithDetails(resolvedIssues);
      
      // 导出到 Excel 文件
      await this.exportToExcel(issuesWithDetails, outputPath);
      
      return {
        success: true,
        message: `成功导出 ${issuesWithDetails.length} 个已解决的 issue`,
        filePath: outputPath,
      };
    } catch (error) {
      this.logger.error('导出失败', error);
      return {
        success: false,
        message: `导出失败: ${error.message}`,
      };
    }
  }

  /**
   * 获取指定时间范围内已解决的 issue
   * @param startDate 开始日期
   * @param endDate 结束日期
   * @returns 已解决的 issue 列表
   */
  private async getResolvedIssues(startDate: Date, endDate: Date): Promise<RedmineIssue[]> {
    // 获取所有已解决的 issue
    const { issues } = await this.redmineClient.listIssues({
      status_id: '*', // 所有状态
      sort: 'updated_on:desc',
      limit: 1000, // 增加限制以获取更多 issue
    });
    
    // 筛选出本周已解决的 issue
    const resolvedIssues = issues.filter(issue => {
      // 检查 issue 是否在本周内更新并且状态为已解决
      const updatedDate = new Date(issue.updated_on);
      const isResolved = issue.status.name.toLowerCase().includes('resolved') || 
                        issue.status.name.toLowerCase().includes('已解决') ||
                        issue.status.name.toLowerCase().includes('closed') ||
                        issue.status.name.toLowerCase().includes('已关闭');
      
      return isWithinInterval(updatedDate, { start: startDate, end: endDate }) && isResolved;
    });
    
    return resolvedIssues;
  }

  /**
   * 获取 issue 的详细信息
   * @param issues issue 列表
   * @returns 包含详细信息的 issue 列表
   */
  private async getIssuesWithDetails(issues: RedmineIssue[]): Promise<IssueWithDetails[]> {
    const issuesWithDetails: IssueWithDetails[] = [];
    
    for (const issue of issues) {
      try {
        // 获取 issue 详情
        const issueDetails = await this.redmineClient.getIssue(issue.id);
        
        // 获取 issue 的时间记录
        const { time_entries } = await this.redmineClient.listTimeEntries({
          issue_id: issue.id,
        });
        
        // 计算总工时
        const totalHours = time_entries.reduce((sum, entry) => sum + (entry.hours || 0), 0);
        
        issuesWithDetails.push({
          id: issueDetails.id,
          subject: issueDetails.subject,
          description: issueDetails.description || '',
          status: issueDetails.status.name,
          priority: issueDetails.priority.name,
          tracker: issueDetails.tracker.name,
          project: issueDetails.project.name,
          author: (issueDetails.author as any).name || '',
          assigned_to: issueDetails.assigned_to ? (issueDetails.assigned_to as any).name || '' : '',
          created_on: format(new Date(issueDetails.created_on), 'yyyy-MM-dd HH:mm:ss'),
          updated_on: format(new Date(issueDetails.updated_on), 'yyyy-MM-dd HH:mm:ss'),
          closed_on: issueDetails.closed_on ? format(new Date(issueDetails.closed_on), 'yyyy-MM-dd HH:mm:ss') : '',
          start_date: issueDetails.start_date || '',
          due_date: issueDetails.due_date || '',
          done_ratio: issueDetails.done_ratio,
          estimated_hours: issueDetails.estimated_hours || 0,
          total_hours: totalHours,
          time_entries_count: time_entries.length,
          journals_count: issueDetails.journals ? issueDetails.journals.length : 0,
          watchers_count: issueDetails.watchers ? issueDetails.watchers.length : 0,
          attachments_count: issueDetails.attachments ? issueDetails.attachments.length : 0,
          custom_fields: issueDetails.custom_fields ? 
            issueDetails.custom_fields.map((field: any) => `${field.name}: ${field.value}`).join('; ') : '',
          time_entries: time_entries.map((entry: RedmineTimeEntry) => ({
            id: entry.id,
            user: (entry.user as any).name || '',
            activity: entry.activity.name,
            hours: entry.hours,
            comments: entry.comments || '',
            spent_on: format(new Date(entry.spent_on), 'yyyy-MM-dd'),
          })).join('; '),
        });
      } catch (error) {
        this.logger.error(`获取 issue ${issue.id} 详情失败`, error);
        issuesWithDetails.push({
          id: issue.id,
          subject: issue.subject,
          description: '',
          status: '',
          priority: '',
          tracker: '',
          project: '',
          author: '',
          assigned_to: '',
          created_on: '',
          updated_on: '',
          closed_on: '',
          start_date: '',
          due_date: '',
          done_ratio: 0,
          estimated_hours: 0,
          total_hours: 0,
          time_entries_count: 0,
          journals_count: 0,
          watchers_count: 0,
          attachments_count: 0,
          custom_fields: '',
          time_entries: '',
          error: `获取详情失败: ${error.message}`,
        });
      }
    }
    
    return issuesWithDetails;
  }

  /**
   * 导出数据到 Excel 文件
   * @param data 要导出的数据
   * @param outputPath 输出文件路径
   */
  private async exportToExcel(data: IssueWithDetails[], outputPath: string): Promise<void> {
    // 确保导出目录存在
    const fs = require('fs');
    const path = require('path');
    const exportDir = path.dirname(outputPath);
    
    if (!fs.existsSync(exportDir)) {
      fs.mkdirSync(exportDir, { recursive: true });
    }
    
    // 创建一个新的工作簿
    const workbook = new ExcelJS.Workbook();
    
    // 添加工作表
    const worksheet = workbook.addWorksheet('已解决的Issue');
    
    // 定义列
    worksheet.columns = [
      { header: 'Redmine No.', key: 'redmineNo', width: 15 },
      { header: 'Project', key: 'project', width: 20 },
      { header: 'Tracker', key: 'tracker', width: 15 },
      { header: 'Description', key: 'description', width: 50 },
      { header: 'Priority', key: 'priority', width: 15 },
      { header: '总预估工时\n(Redmine上预估工时)', key: 'totalEstimatedHours', width: 20 },
      { header: '预估工时\n(Redmine上预估工时)', key: 'estimatedHours', width: 20 },
      { header: '系数工时', key: 'coefficientHours', width: 15 },
      { header: 'Need Impact Analysis', key: 'needImpactAnalysis', width: 20 },
      { header: 'Is Study Issue', key: 'isStudyIssue', width: 15 },
      { header: 'Seniority', key: 'seniority', width: 15 },
      { header: 'Reopened Developer', key: 'reopenedDeveloper', width: 20 },
      { header: 'Assignee', key: 'assignee', width: 20 },
      { header: 'Due Date', key: 'dueDate', width: 15 },
      { header: 'Start Date', key: 'startDate', width: 15 },
      { header: 'Resolved Date', key: 'resolvedDate', width: 20 },
    ];
    
    // 添加数据行
    data.forEach(issue => {
      worksheet.addRow({
        redmineNo: issue.id,
        project: issue.project,
        tracker: issue.tracker,
        description: issue.subject,
        priority: issue.priority,
        totalEstimatedHours: issue.estimated_hours,
        estimatedHours: issue.estimated_hours,
        coefficientHours: '', // 暂时为空，可以根据需要计算
        needImpactAnalysis: '', // 暂时为空，可以从自定义字段中获取
        isStudyIssue: '', // 暂时为空，可以从自定义字段中获取
        seniority: '', // 暂时为空，可以根据需要计算
        reopenedDeveloper: issue.author,
        assignee: issue.assigned_to,
        dueDate: issue.due_date,
        startDate: issue.start_date,
        resolvedDate: issue.closed_on,
      });
    });
    
    // 设置标题行样式
    const headerRow = worksheet.getRow(1);
    headerRow.font = { bold: true };
    headerRow.alignment = { vertical: 'middle', horizontal: 'center' };
    headerRow.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFE0E0E0' },
    };
    headerRow.border = {
      top: { style: 'thin' },
      left: { style: 'thin' },
      bottom: { style: 'thin' },
      right: { style: 'thin' },
    };
    
    // 设置数据行样式
    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber > 1) { // 跳过标题行
        row.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
        row.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' },
        };
      }
    });
    
    // 自动调整列宽
    worksheet.columns.forEach(column => {
      if (column.header) {
        column.width = Math.max(
          column.width || 10,
          column.header.toString().length + 5
        );
      }
    });
    
    // 写入文件
    await workbook.xlsx.writeFile(outputPath);
    this.logger.log(`数据已导出到: ${outputPath}`);
  }
}