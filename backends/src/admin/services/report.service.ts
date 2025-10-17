import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { firstValueFrom } from 'rxjs';
import { HttpService } from '@nestjs/axios';

@Injectable()
export class ReportService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly httpService: HttpService,
  ) {}

  async getWeeklyReport(startDate?: Date, endDate?: Date) {
    // 使用提供的日期或默认为本周
    const startOfWeek = startDate || new Date();
    if (!startDate) {
      startOfWeek.setDate(new Date().getDate() - new Date().getDay());
      startOfWeek.setHours(0, 0, 0, 0);
    }
    
    const endOfWeek = endDate || new Date(startOfWeek);
    if (!endDate) {
      endOfWeek.setDate(startOfWeek.getDate() + 7);
    }
    // 获取本周创建的问题
    const createdIssues = await (this.prisma as any).issue.findMany({
      where: {
        createdOn: {
          gte: startOfWeek,
          lt: endOfWeek,
        },
      },
      include: {
        project: {
          select: {
            name: true,
          },
        },
        author: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
        assignedTo: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
      },
    });
    
    // 获取本周解决问题的
    const resolvedIssues = await (this.prisma as any).issue.findMany({
      where: {
        statusName: '已解决',
        updatedOn: {
          gte: startOfWeek,
          lt: endOfWeek,
        },
      },
      include: {
        project: {
          select: {
            name: true,
          },
        },
        author: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
        assignedTo: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
      },
    });
    
    // 获取本周更新的问题
    const updatedIssues = await (this.prisma as any).issue.findMany({
      where: {
        updatedOn: {
          gte: startOfWeek,
          lt: endOfWeek,
        },
        NOT: {
          createdOn: {
            gte: startOfWeek,
            lt: endOfWeek,
          },
        },
      },
      include: {
        project: {
          select: {
            name: true,
          },
        },
        author: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
        assignedTo: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
      },
    });
    
    // 按项目分组统计
    const projectsStats = await (this.prisma as any).issue.groupBy({
      by: ['projectId'],
      where: {
        OR: [
          {
            createdOn: {
              gte: startOfWeek,
              lt: endOfWeek,
            },
          },
          {
            statusName: '已解决',
            updatedOn: {
              gte: startOfWeek,
              lt: endOfWeek,
            },
          },
        ],
      },
      _count: {
        id: true,
      },
    });
    
    // 获取项目详细信息
    const projectIds = projectsStats.map(stat => stat.projectId);
    const projects = await (this.prisma as any).project.findMany({
      where: {
        id: {
          in: projectIds,
        },
      },
      select: {
        id: true,
        name: true,
        identifier: true,
      },
    });
    
    // 合并项目统计信息
    const projectStats = projectsStats.map(stat => {
      const project = projects.find(p => p.id === stat.projectId);
      return {
        projectId: stat.projectId,
        projectName: project ? project.name : '未知项目',
        projectIdentifier: project ? project.identifier : 'unknown',
        count: stat._count.id,
      };
    });
    
    // 按用户分组统计（解决问题）
    const resolvedByUserStats = await (this.prisma as any).issue.groupBy({
      by: ['assignedToId'],
      where: {
        statusName: '已解决',
        updatedOn: {
          gte: startOfWeek,
          lt: endOfWeek,
        },
      },
      _count: {
        id: true,
      },
    });
    
    // 获取用户详细信息
    const userIds = resolvedByUserStats
      .filter(stat => stat.assignedToId !== null)
      .map(stat => stat.assignedToId);
    
    const users = await (this.prisma as any).user.findMany({
      where: {
        id: {
          in: userIds,
        },
      },
      select: {
        id: true,
        firstname: true,
        lastname: true,
      },
    });
    
    // 合并用户统计信息
    const userStats = resolvedByUserStats.map(stat => {
      if (stat.assignedToId === null) {
        return {
          userId: null,
          userName: '未分配',
          count: stat._count.id,
        };
      }
      
      const user = users.find(u => u.id === stat.assignedToId);
      return {
        userId: stat.assignedToId,
        userName: user ? `${user.firstname} ${user.lastname}` : '未知用户',
        count: stat._count.id,
      };
    });
    
    // 按优先级分组统计
    const priorityStats = await (this.prisma as any).issue.groupBy({
      by: ['priorityName'],
      where: {
        OR: [
          {
            createdOn: {
              gte: startOfWeek,
              lt: endOfWeek,
            },
          },
          {
            statusName: '已解决',
            updatedOn: {
              gte: startOfWeek,
              lt: endOfWeek,
            },
          },
        ],
      },
      _count: {
        id: true,
      },
    });
    
    // 按状态分组统计
    const statusStats = await (this.prisma as any).issue.groupBy({
      by: ['statusName'],
      where: {
        OR: [
          {
            createdOn: {
              gte: startOfWeek,
              lt: endOfWeek,
            },
          },
          {
            updatedOn: {
              gte: startOfWeek,
              lt: endOfWeek,
            },
          },
        ],
      },
      _count: {
        id: true,
      },
    });
    
    // 按天分组统计
    const weeklyStats: Array<{
      day: number;
      start: Date;
      end: Date;
      createdCount: number;
      resolvedCount: number;
    }> = [];
    for (let i = 0; i < 7; i++) {
      const dayStart = new Date(startOfWeek);
      dayStart.setDate(startOfWeek.getDate() + i);
      
      const dayEnd = new Date(dayStart);
      dayEnd.setDate(dayStart.getDate() + 1);
      
      const createdInDay = createdIssues.filter(issue => 
        issue.createdOn >= dayStart && issue.createdOn < dayEnd
      );
      
      const resolvedInDay = resolvedIssues.filter(issue => 
        issue.updatedOn >= dayStart && issue.updatedOn < dayEnd
      );
      
      weeklyStats.push({
        day: i + 1,
        start: dayStart,
        end: dayEnd,
        createdCount: createdInDay.length,
        resolvedCount: resolvedInDay.length,
      });
    }
    
    return {
      period: {
        start: startOfWeek,
        end: endOfWeek,
      },
      summary: {
        createdIssuesCount: createdIssues.length,
        resolvedIssuesCount: resolvedIssues.length,
        updatedIssuesCount: updatedIssues.length,
      },
      issues: {
        created: createdIssues,
        resolved: resolvedIssues,
        updated: updatedIssues,
      },
      stats: {
        byProject: projectStats,
        byUser: userStats,
        byPriority: priorityStats,
        byStatus: statusStats,
      },
      weeklyStats,
    };
  }

  async getMonthlyReport(year?: number, month?: number) {
    // 如果没有指定年份和月份，使用当前月份
    const now = new Date();
    const reportYear = year !== undefined ? year : now.getFullYear();
    const reportMonth = month !== undefined ? month : now.getMonth();
    
    // 获取指定月份的开始和结束日期
    const startOfMonth = new Date(reportYear, reportMonth, 1);
    const endOfMonth = new Date(reportYear, reportMonth + 1, 0);
    
    // 获取本月创建的问题
    const createdIssues = await (this.prisma as any).issue.findMany({
      where: {
        createdOn: {
          gte: startOfMonth,
          lt: endOfMonth,
        },
      },
      include: {
        project: {
          select: {
            name: true,
          },
        },
        author: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
        assignedTo: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
      },
    });
    
    // 获取本月解决问题的
    const resolvedIssues = await (this.prisma as any).issue.findMany({
      where: {
        statusName: '已解决',
        updatedOn: {
          gte: startOfMonth,
          lt: endOfMonth,
        },
      },
      include: {
        project: {
          select: {
            name: true,
          },
        },
        author: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
        assignedTo: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
      },
    });
    
    // 按周分组统计
    const weeksInMonth = Math.ceil(endOfMonth.getDate() / 7);
    const weeklyStats: Array<{
      week: number;
      start: Date;
      end: Date;
      createdCount: number;
      resolvedCount: number;
    }> = [];
    
    for (let i = 0; i < weeksInMonth; i++) {
      const weekStart = new Date(reportYear, reportMonth, i * 7 + 1);
      const weekEnd = new Date(reportYear, reportMonth, Math.min((i + 1) * 7, endOfMonth.getDate()));
      
      const createdInWeek = createdIssues.filter(issue => 
        issue.createdOn >= weekStart && issue.createdOn < weekEnd
      );
      
      const resolvedInWeek = resolvedIssues.filter(issue => 
        issue.updatedOn >= weekStart && issue.updatedOn < weekEnd
      );
      
      weeklyStats.push({
        week: i + 1,
        start: weekStart,
        end: weekEnd,
        createdCount: createdInWeek.length,
        resolvedCount: resolvedInWeek.length,
      });
    }
    
    // 按项目分组统计
    const projectsStats = await (this.prisma as any).issue.groupBy({
      by: ['projectId'],
      where: {
        OR: [
          {
            createdOn: {
              gte: startOfMonth,
              lt: endOfMonth,
            },
          },
          {
            statusName: '已解决',
            updatedOn: {
              gte: startOfMonth,
              lt: endOfMonth,
            },
          },
        ],
      },
      _count: {
        id: true,
      },
    });
    
    // 获取项目详细信息
    const projectIds = projectsStats.map(stat => stat.projectId);
    const projects = await (this.prisma as any).project.findMany({
      where: {
        id: {
          in: projectIds,
        },
      },
      select: {
        id: true,
        name: true,
        identifier: true,
      },
    });
    
    // 合并项目统计信息
    const projectStats = projectsStats.map(stat => {
      const project = projects.find(p => p.id === stat.projectId);
      return {
        projectId: stat.projectId,
        projectName: project ? project.name : '未知项目',
        projectIdentifier: project ? project.identifier : 'unknown',
        count: stat._count.id,
      };
    });
    
    // 按用户分组统计（解决问题）
    const resolvedByUserStats = await (this.prisma as any).issue.groupBy({
      by: ['assignedToId'],
      where: {
        statusName: '已解决',
        updatedOn: {
          gte: startOfMonth,
          lt: endOfMonth,
        },
      },
      _count: {
        id: true,
      },
    });
    
    // 获取用户详细信息
    const userIds = resolvedByUserStats
      .filter(stat => stat.assignedToId !== null)
      .map(stat => stat.assignedToId);
    
    const users = await (this.prisma as any).user.findMany({
      where: {
        id: {
          in: userIds,
        },
      },
      select: {
        id: true,
        firstname: true,
        lastname: true,
      },
    });
    
    // 合并用户统计信息
    const userStats = resolvedByUserStats.map(stat => {
      if (stat.assignedToId === null) {
        return {
          userId: null,
          userName: '未分配',
          count: stat._count.id,
        };
      }
      
      const user = users.find(u => u.id === stat.assignedToId);
      return {
        userId: stat.assignedToId,
        userName: user ? `${user.firstname} ${user.lastname}` : '未知用户',
        count: stat._count.id,
      };
    });
    
    return {
      period: {
        year: reportYear,
        month: reportMonth + 1, // JavaScript月份从0开始
        start: startOfMonth,
        end: endOfMonth,
      },
      summary: {
        createdIssuesCount: createdIssues.length,
        resolvedIssuesCount: resolvedIssues.length,
      },
      weeklyStats,
      stats: {
        byProject: projectStats,
        byUser: userStats,
      },
    };
  }

  async getProjectReport(projectId: number, startDate?: Date, endDate?: Date) {
    // 如果没有指定日期范围，使用最近30天
    const now = new Date();
    const defaultStartDate = new Date(now);
    defaultStartDate.setDate(now.getDate() - 30);
    
    const reportStartDate = startDate || defaultStartDate;
    const reportEndDate = endDate || now;
    
    // 获取项目详情
    const project = await (this.prisma as any).project.findUnique({
      where: { id: projectId },
    });
    
    if (!project) {
      throw new Error('Project not found');
    }
    
    // 获取指定时间范围内创建的问题
    const createdIssues = await (this.prisma as any).issue.findMany({
      where: {
        projectId,
        createdOn: {
          gte: reportStartDate,
          lt: reportEndDate,
        },
      },
      include: {
        author: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
        assignedTo: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
      },
    });
    
    // 获取指定时间范围内解决的问题
    const resolvedIssues = await (this.prisma as any).issue.findMany({
      where: {
        projectId,
        statusName: '已解决',
        updatedOn: {
          gte: reportStartDate,
          lt: reportEndDate,
        },
      },
      include: {
        author: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
        assignedTo: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
      },
    });
    
    // 按状态分组统计
    const statusStats = await (this.prisma as any).issue.groupBy({
      by: ['statusName'],
      where: {
        projectId,
      },
      _count: {
        id: true,
      },
    });
    
    // 按优先级分组统计
    const priorityStats = await (this.prisma as any).issue.groupBy({
      by: ['priorityName'],
      where: {
        projectId,
      },
      _count: {
        id: true,
      },
    });
    
    // 按用户分组统计（分配的问题）
    const assignedToUserStats = await (this.prisma as any).issue.groupBy({
      by: ['assignedToId'],
      where: {
        projectId,
      },
      _count: {
        id: true,
      },
    });
    
    // 获取用户详细信息
    const userIds = assignedToUserStats
      .filter(stat => stat.assignedToId !== null)
      .map(stat => stat.assignedToId);
    
    const users = await (this.prisma as any).user.findMany({
      where: {
        id: {
          in: userIds,
        },
      },
      select: {
        id: true,
        firstname: true,
        lastname: true,
      },
    });
    
    // 合并用户统计信息
    const userStats = assignedToUserStats.map(stat => {
      if (stat.assignedToId === null) {
        return {
          userId: null,
          userName: '未分配',
          count: stat._count.id,
        };
      }
      
      const user = users.find(u => u.id === stat.assignedToId);
      return {
        userId: stat.assignedToId,
        userName: user ? `${user.firstname} ${user.lastname}` : '未知用户',
        count: stat._count.id,
      };
    });
    
    return {
      project,
      period: {
        start: reportStartDate,
        end: reportEndDate,
      },
      summary: {
        createdIssuesCount: createdIssues.length,
        resolvedIssuesCount: resolvedIssues.length,
      },
      issues: {
        created: createdIssues,
        resolved: resolvedIssues,
      },
      stats: {
        byStatus: statusStats,
        byPriority: priorityStats,
        byUser: userStats,
      },
    };
  }
}