import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ExportService } from '../export/export.service';
import { join } from 'path';

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(private readonly exportService: ExportService) {}

  /**
   * 每周五下午5点执行导出本周已解决的 issue
   */
  @Cron('0 17 * * 5', {
    name: 'exportResolvedIssues',
    timeZone: 'Asia/Shanghai',
  })
  async handleExportResolvedIssues() {
    try {
      this.logger.log('开始执行定时任务：导出本周已解决的 issue');
      
      // 设置输出路径
      const outputPath = join(process.cwd(), 'exports', `weekly-resolved-issues-${new Date().toISOString().split('T')[0]}.xlsx`);
      
      // 执行导出
      const result = await this.exportService.exportResolvedIssuesThisWeek(outputPath);
      
      if (result.success) {
        this.logger.log(`定时任务执行成功：${result.message}，文件路径：${result.filePath}`);
      } else {
        this.logger.warn(`定时任务执行失败：${result.message}`);
      }
    } catch (error) {
      this.logger.error('定时任务执行出错', error);
    }
  }

  /**
   * 每天凌晨1点检查并创建导出目录（如果不存在）
   */
  @Cron(CronExpression.EVERY_DAY_AT_1AM, {
    name: 'checkExportDirectory',
    timeZone: 'Asia/Shanghai',
  })
  async handleCheckExportDirectory() {
    try {
      this.logger.log('检查并创建导出目录');
      
      const fs = require('fs');
      const exportDir = join(process.cwd(), 'exports');
      
      // 检查目录是否存在，不存在则创建
      if (!fs.existsSync(exportDir)) {
        fs.mkdirSync(exportDir, { recursive: true });
        this.logger.log(`创建导出目录：${exportDir}`);
      }
    } catch (error) {
      this.logger.error('检查导出目录出错', error);
    }
  }
}