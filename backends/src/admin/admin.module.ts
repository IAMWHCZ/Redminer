import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { AdminController } from './controllers/admin.controller';
import { DashboardController } from './controllers/dashboard.controller';
import { ReportController } from './controllers/report.controller';
import { ConfigController } from './controllers/config.controller';
import { VisualizationController } from './controllers/visualization.controller';
import { AdminService } from './services/admin.service';
import { DashboardService } from './services/dashboard.service';
import { ReportService } from './services/report.service';
import { ConfigService } from './services/config.service';
import { VisualizationService } from './services/visualization.service';
import { PrismaService } from './services/prisma.service';
import { RedmineService } from './services/redmine.service';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [HttpModule, AuthModule],
  controllers: [AdminController, DashboardController, ReportController, ConfigController, VisualizationController],
  providers: [AdminService, DashboardService, ReportService, ConfigService, VisualizationService, PrismaService, RedmineService],
  exports: [AdminService, DashboardService, ReportService, ConfigService, VisualizationService, PrismaService, RedmineService],
})
export class AdminModule {}