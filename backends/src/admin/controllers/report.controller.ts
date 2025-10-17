import { Controller, Get, Query } from '@nestjs/common';
import { ReportService } from '../services/report.service';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';

@ApiTags('reports')
@Controller('admin/reports')
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  @Get('weekly')
  @ApiOperation({ summary: '获取周报数据' })
  @ApiQuery({ name: 'startDate', required: false, description: '开始日期 (YYYY-MM-DD)' })
  @ApiQuery({ name: 'endDate', required: false, description: '结束日期 (YYYY-MM-DD)' })
  async getWeeklyReport(
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    // 将字符串日期转换为Date对象
    const start = startDate ? new Date(startDate) : undefined;
    const end = endDate ? new Date(endDate) : undefined;
    return this.reportService.getWeeklyReport(start, end);
  }

  @Get('monthly')
  @ApiOperation({ summary: '获取月报数据' })
  @ApiQuery({ name: 'year', required: false, description: '年份 (YYYY)' })
  @ApiQuery({ name: 'month', required: false, description: '月份 (MM)' })
  async getMonthlyReport(
    @Query('year') year?: string,
    @Query('month') month?: string,
  ) {
    // 将字符串转换为数字
    const yearNum = year ? parseInt(year, 10) : undefined;
    const monthNum = month ? parseInt(month, 10) : undefined;
    return this.reportService.getMonthlyReport(yearNum, monthNum);
  }

  @Get('project')
  @ApiOperation({ summary: '获取项目报告' })
  @ApiQuery({ name: 'projectId', required: true, description: '项目ID' })
  async getProjectReport(@Query('projectId') projectId: string) {
    return this.reportService.getProjectReport(parseInt(projectId, 10));
  }
}