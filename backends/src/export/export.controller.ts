import { Controller, Get, Query, Res, HttpStatus } from '@nestjs/common';
import { type Response } from 'express';
import { ExportService } from './export.service';
import { join } from 'path';
import { format } from 'date-fns';

@Controller('export')
export class ExportController {
  constructor(private readonly exportService: ExportService) {}

  /**
   * 导出本周已解决的 issue 及其详情信息
   * @param outputPath 输出文件路径（可选）
   * @param res 响应对象
   */
  @Get('resolved-issues-this-week')
  async exportResolvedIssuesThisWeek(
    @Query('outputPath') outputPath?: string,
    @Res() res?: Response,
  ) {
    // 计算上周三和下周三的日期，用于文件命名
    const today = new Date();
    const currentDayOfWeek = today.getDay(); // 0 = 周日, 1 = 周一, ..., 6 = 周六
    const daysSinceLastWednesday = (currentDayOfWeek + 4) % 7; // 计算距离上周三的天数
    const daysUntilNextWednesday = (7 - daysSinceLastWednesday) % 7; // 计算距离下周三的天数
    
    const lastWednesday = new Date(today);
    lastWednesday.setDate(today.getDate() - daysSinceLastWednesday);
    
    const nextWednesday = new Date(today);
    nextWednesday.setDate(today.getDate() + daysUntilNextWednesday);
    
    // 设置默认输出路径，使用上周三到下周三的日期格式
    const defaultOutputPath = join(process.cwd(), 'exports', `resolved-issues-${format(lastWednesday, 'yyyy-MM-dd')}-to-${format(nextWednesday, 'yyyy-MM-dd')}.xlsx`);
    const finalOutputPath = outputPath || defaultOutputPath;
    
    // 执行导出
    const result = await this.exportService.exportResolvedIssuesThisWeek(finalOutputPath);
    
    if (!result.success) {
      return res?.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: result.message,
      });
    }
    
    // 返回文件下载链接
    return res?.status(HttpStatus.OK).json({
      success: true,
      message: result.message,
      filePath: result.filePath,
      downloadUrl: result.filePath ? `/export/download?path=${encodeURIComponent(result.filePath)}` : '',
    });
  }

  /**
   * 下载导出的文件
   * @param path 文件路径
   * @param res 响应对象
   */
  @Get('download')
  async downloadFile(@Query('path') path: string, @Res() res: Response) {
    try {
      const fs = require('fs');
      
      // 检查文件是否存在
      if (!fs.existsSync(path)) {
        return res.status(HttpStatus.NOT_FOUND).json({
          success: false,
          message: '文件不存在',
        });
      }
      
      // 获取文件名
      const fileName = path.split('/').pop() || path.split('\\').pop();
      
      // 设置响应头
      res.setHeader('Content-Disposition', `attachment; filename=${fileName}`);
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      
      // 发送文件
      const fileStream = fs.createReadStream(path);
      fileStream.pipe(res);
    } catch (error) {
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: `下载失败: ${error.message}`,
      });
    }
  }
}