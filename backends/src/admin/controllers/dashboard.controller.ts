import { Controller, Get, Param, Query } from '@nestjs/common';
import { DashboardService } from '../services/dashboard.service';

@Controller('admin/dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get()
  getDashboardStats() {
    return this.dashboardService.getDashboardStats();
  }

  @Get('project/:id')
  getProjectStats(@Param('id') id: string) {
    return this.dashboardService.getProjectStats(parseInt(id, 10));
  }

  @Get('user/:id')
  getUserStats(@Param('id') id: string) {
    return this.dashboardService.getUserStats(parseInt(id, 10));
  }
}