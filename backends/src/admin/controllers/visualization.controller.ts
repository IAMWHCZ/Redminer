import { Controller, Get, Query } from '@nestjs/common';
import { VisualizationService } from '../services/visualization.service';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';

@ApiTags('visualization')
@Controller('admin/visualization')
export class VisualizationController {
  constructor(private readonly visualizationService: VisualizationService) {}

  @Get('issue-status-distribution')
  @ApiOperation({ summary: '获取问题状态分布' })
  async getIssueStatusDistribution() {
    return this.visualizationService.getIssueStatusDistribution();
  }

  @Get('issue-priority-distribution')
  @ApiOperation({ summary: '获取问题优先级分布' })
  async getIssuePriorityDistribution() {
    return this.visualizationService.getIssuePriorityDistribution();
  }

  @Get('project-issue-count')
  @ApiOperation({ summary: '获取项目问题数量' })
  async getProjectIssueCount() {
    return this.visualizationService.getProjectIssueCount();
  }

  @Get('user-issue-count')
  @ApiOperation({ summary: '获取用户问题数量' })
  async getUserIssueCount() {
    return this.visualizationService.getUserIssueCount();
  }

  @Get('creation-trend')
  async getIssueCreationTrend(@Query('days') days: string = '30') {
    return this.visualizationService.getIssueCreationTrend(days);
  }

  @Get('issue-resolution-trend')
  @ApiOperation({ summary: '获取问题解决趋势' })
  @ApiQuery({ name: 'days', required: false, description: '天数', type: Number })
  async getIssueResolutionTrend(@Query('days') days: string = '30') {
    return this.visualizationService.getIssueResolutionTrend(days);
  }

  @Get('project-progress')
  @ApiOperation({ summary: '获取项目进度' })
  async getProjectProgress() {
    return this.visualizationService.getProjectProgress();
  }

  @Get('weekly-activity')
  @ApiOperation({ summary: '获取本周活动' })
  async getWeeklyActivity() {
    return this.visualizationService.getWeeklyActivity();
  }
}