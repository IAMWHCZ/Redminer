import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { AdminService } from '../services/admin.service';
import { RedmineService } from '../services/redmine.service';
import { CreateRedmineConfigDto } from '../dto/redmine-config.dto';
import { UpdateRedmineConfigDto } from '../dto/redmine-config.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { Roles } from '../../auth/roles.decorator';
import { RolesGuard } from '../../auth/roles.guard';

@ApiTags('admin')
@ApiBearerAuth()
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminController {
  constructor(
    private readonly adminService: AdminService,
    private readonly redmineService: RedmineService,
  ) {}

  @Get('redmine-config')
  @ApiOperation({ summary: '获取Redmine配置列表' })
  @ApiResponse({ status: 200, description: '成功返回Redmine配置列表' })
  getRedmineConfig() {
    return this.adminService.getRedmineConfig();
  }

  @Post('redmine-config')
  @ApiOperation({ summary: '创建Redmine配置' })
  @ApiResponse({ status: 201, description: '成功创建Redmine配置' })
  createRedmineConfig(@Body() createRedmineConfigDto: CreateRedmineConfigDto) {
    return this.adminService.createRedmineConfig(createRedmineConfigDto);
  }

  @Put('redmine-config/:id')
  @ApiOperation({ summary: '更新Redmine配置' })
  @ApiParam({ name: 'id', description: '配置ID' })
  @ApiResponse({ status: 200, description: '成功更新Redmine配置' })
  updateRedmineConfig(
    @Param('id') id: string,
    @Body() updateRedmineConfigDto: UpdateRedmineConfigDto,
  ) {
    return this.adminService.updateRedmineConfig(+id, updateRedmineConfigDto);
  }

  @Delete('redmine-config/:id')
  @ApiOperation({ summary: '删除Redmine配置' })
  @ApiParam({ name: 'id', description: '配置ID' })
  @ApiResponse({ status: 200, description: '成功删除Redmine配置' })
  removeRedmineConfig(@Param('id') id: string) {
    return this.adminService.removeRedmineConfig(+id);
  }

  @Get('dashboard')
  @ApiOperation({ summary: '获取仪表板数据' })
  @ApiResponse({ status: 200, description: '成功返回仪表板数据' })
  getDashboard() {
    return this.adminService.getDashboard();
  }

  @Get('users')
  @ApiOperation({ summary: '获取用户列表' })
  @ApiResponse({ status: 200, description: '成功返回用户列表' })
  getUsers() {
    return this.adminService.getUsers();
  }

  @Get('projects')
  @ApiOperation({ summary: '获取项目列表' })
  @ApiResponse({ status: 200, description: '成功返回项目列表' })
  getProjects() {
    return this.adminService.getProjects();
  }

  @Get('issues')
  @ApiOperation({ summary: '获取问题列表' })
  @ApiQuery({ name: 'project_id', required: false, description: '项目ID' })
  @ApiResponse({ status: 200, description: '成功返回问题列表' })
  getIssues(@Query('project_id') projectId?: string) {
    return this.adminService.getIssues(projectId);
  }

  @Post('sync/projects')
  @ApiOperation({ summary: '同步项目数据' })
  @ApiResponse({ status: 200, description: '成功同步项目数据' })
  syncProjects() {
    return this.redmineService.syncProjects();
  }

  @Post('sync/users')
  @ApiOperation({ summary: '同步用户数据' })
  @ApiResponse({ status: 200, description: '成功同步用户数据' })
  syncUsers() {
    return this.redmineService.syncUsers();
  }

  @Post('sync/issues')
  @ApiOperation({ summary: '同步问题数据' })
  @ApiQuery({ name: 'project_id', required: false, description: '项目ID' })
  @ApiResponse({ status: 200, description: '成功同步问题数据' })
  syncIssues(@Query('project_id') projectId?: string) {
    return this.redmineService.syncIssues(projectId ? +projectId : undefined);
  }
}