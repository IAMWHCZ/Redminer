import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Injectable()
export class VisualizationService {
  constructor(private readonly prisma: PrismaService) {}

  async getIssueStatusDistribution() {
    const issues = await (this.prisma as any).issue.groupBy({
      by: ['statusName'],
      _count: {
        id: true,
      },
    });

    return issues.map(item => ({
      status: item.statusName,
      count: item._count.id,
    }));
  }

  async getIssuePriorityDistribution() {
    const issues = await (this.prisma as any).issue.groupBy({
      by: ['priorityName'],
      _count: {
        id: true,
      },
    });

    return issues.map(item => ({
      priority: item.priorityName,
      count: item._count.id,
    }));
  }

  async getProjectIssueCount() {
    const projects = await (this.prisma as any).project.findMany({
      include: {
        _count: {
          select: {
            issues: true,
          },
        },
      },
    });

    return projects.map(project => ({
      projectId: project.id,
      projectName: project.name,
      issueCount: project._count.issues,
    }));
  }

  async getUserIssueCount() {
    const users = await (this.prisma as any).user.findMany({
      include: {
        _count: {
          select: {
            assignedIssues: true,
            authoredIssues: true,
          },
        },
      },
    });

    return users.map(user => ({
      userId: user.id,
      userName: `${user.firstname} ${user.lastname}`,
      assignedCount: user._count.assignedIssues,
      authoredCount: user._count.authoredIssues,
    }));
  }

  async getIssueCreationTrend(days: string = '30') {
    const daysNumber = parseInt(days, 10) || 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - daysNumber);

    const issues = await (this.prisma as any).issue.findMany({
      where: {
        createdOn: {
          gte: startDate,
        },
      },
      select: {
        createdOn: true,
      },
    });

    // 按日期分组
    const groupedByDate: Record<string, number> = {};
    
    for (let i = 0; i < daysNumber; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      groupedByDate[dateStr] = 0;
    }

    issues.forEach(issue => {
      const dateStr = issue.createdOn.toISOString().split('T')[0];
      if (groupedByDate[dateStr] !== undefined) {
        groupedByDate[dateStr]++;
      }
    });

    return Object.entries(groupedByDate)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  async getIssueResolutionTrend(days: string = '30') {
    const daysNumber = parseInt(days, 10) || 30;
    // 假设已解决的问题状态为"已解决"或"已关闭"
    const resolvedIssues = await (this.prisma as any).issue.findMany({
      where: {
        updatedOn: {
          gte: new Date(Date.now() - daysNumber * 24 * 60 * 60 * 1000),
        },
        statusName: {
          in: ['已解决', '已关闭', 'Resolved', 'Closed'],
        },
      },
      select: {
        updatedOn: true,
      },
    });

    // 按日期分组
    const groupedByDate: Record<string, number> = {};
    
    for (let i = 0; i < daysNumber; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      groupedByDate[dateStr] = 0;
    }

    resolvedIssues.forEach(issue => {
      const dateStr = issue.updatedOn.toISOString().split('T')[0];
      if (groupedByDate[dateStr] !== undefined) {
        groupedByDate[dateStr]++;
      }
    });

    return Object.entries(groupedByDate)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  async getProjectProgress() {
    const projects = await (this.prisma as any).project.findMany({
      include: {
        issues: {
          select: {
            statusName: true,
          },
        },
      },
    });

    return projects.map(project => {
      const totalIssues = project.issues.length;
      const resolvedIssues = project.issues.filter(
        issue => ['已解决', '已关闭', 'Resolved', 'Closed'].includes(issue.statusName)
      ).length;
      
      const progressPercentage = totalIssues > 0 ? (resolvedIssues / totalIssues) * 100 : 0;

      return {
        projectId: project.id,
        projectName: project.name,
        totalIssues,
        resolvedIssues,
        progressPercentage: Math.round(progressPercentage * 100) / 100, // 保留两位小数
      };
    });
  }

  async getWeeklyActivity() {
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay()); // 本周开始（周日）
    weekStart.setHours(0, 0, 0, 0);
    
    const activities = await (this.prisma as any).activity.findMany({
      where: {
        createdAt: {
          gte: weekStart,
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    });

    // 按天分组
    const weeklyData: Record<string, any[]> = {};
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      weeklyData[dateStr] = [];
    }

    activities.forEach(activity => {
      const dateStr = activity.createdAt.toISOString().split('T')[0];
      if (weeklyData[dateStr]) {
        weeklyData[dateStr].push(activity);
      }
    });

    return Object.entries(weeklyData).map(([date, activities]) => ({
      date,
      count: activities.length,
      activities,
    }));
  }
}