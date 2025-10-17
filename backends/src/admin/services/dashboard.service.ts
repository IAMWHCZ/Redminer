import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getDashboardStats() {
    // 获取项目总数
    const totalProjects = await (this.prisma as any).project.count();
    
    // 获取问题总数
    const totalIssues = await (this.prisma as any).issue.count();
    
    // 获取用户总数
    const totalUsers = await (this.prisma as any).user.count();
    
    // 获取本周已解决的问题数量
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 7);
    
    const resolvedIssuesThisWeek = await (this.prisma as any).issue.count({
      where: {
        statusName: '已解决',
        updatedOn: {
          gte: startOfWeek,
          lt: endOfWeek,
        },
      },
    });
    
    // 获取待处理问题数量
    const pendingIssues = await (this.prisma as any).issue.count({
      where: {
        statusName: {
          notIn: ['已解决', '已关闭'],
        },
      },
    });
    
    // 获取高优先级问题数量
    const highPriorityIssues = await (this.prisma as any).issue.count({
      where: {
        priorityName: {
          in: ['高', '紧急', 'Urgent', 'High'],
        },
        statusName: {
          notIn: ['已解决', '已关闭'],
        },
      },
    });
    
    // 获取最近活动
    const recentActivities = await (this.prisma as any).activity.findMany({
      take: 10,
      orderBy: {
        createdAt: 'desc',
      },
    });
    
    // 获取项目状态分布
    const projectsByStatus = await (this.prisma as any).project.groupBy({
      by: ['status'],
      _count: {
        id: true,
      },
    });
    
    // 获取问题状态分布
    const issuesByStatus = await (this.prisma as any).issue.groupBy({
      by: ['statusName'],
      _count: {
        id: true,
      },
    });
    
    // 获取问题优先级分布
    const issuesByPriority = await (this.prisma as any).issue.groupBy({
      by: ['priorityName'],
      _count: {
        id: true,
      },
    });
    
    // 获取最近创建的问题
    const recentIssues = await (this.prisma as any).issue.findMany({
      take: 10,
      orderBy: {
        createdOn: 'desc',
      },
      include: {
        project: {
          select: {
            name: true,
          },
        },
        assignedTo: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
        author: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
      },
    });
    
    // 获取最近更新的问题
    const recentlyUpdatedIssues = await (this.prisma as any).issue.findMany({
      take: 10,
      orderBy: {
        updatedOn: 'desc',
      },
      include: {
        project: {
          select: {
            name: true,
          },
        },
        assignedTo: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
        author: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
      },
    });
    
    // 获取最活跃的用户（基于创建的问题数量）
    const topUsersByIssueCount = await (this.prisma as any).user.findMany({
      take: 10,
      orderBy: {
        authoredIssues: {
          _count: 'desc',
        },
      },
      select: {
        id: true,
        firstname: true,
        lastname: true,
        mail: true,
        _count: {
          select: {
            authoredIssues: true,
          },
        },
      },
    });
    
    // 获取项目问题数量排名
    const topProjectsByIssueCount = await (this.prisma as any).project.findMany({
      take: 10,
      orderBy: {
        issues: {
          _count: 'desc',
        },
      },
      select: {
        id: true,
        name: true,
        identifier: true,
        _count: {
          select: {
            issues: true,
          },
        },
      },
    });
    
    return {
      summary: {
        totalProjects,
        totalIssues,
        totalUsers,
        resolvedIssuesThisWeek,
        pendingIssues,
        highPriorityIssues,
      },
      charts: {
        projectsByStatus,
        issuesByStatus,
        issuesByPriority,
      },
      recent: {
        activities: recentActivities,
        issues: recentIssues,
        updatedIssues: recentlyUpdatedIssues,
      },
      rankings: {
        users: topUsersByIssueCount,
        projects: topProjectsByIssueCount,
      },
    };
  }

  async getProjectStats(projectId: number) {
    // 获取项目详情
    const project = await (this.prisma as any).project.findUnique({
      where: { id: projectId },
      include: {
        _count: {
          select: {
            issues: true,
          },
        },
      },
    });
    
    if (!project) {
      throw new Error('Project not found');
    }
    
    // 获取项目问题状态分布
    const issuesByStatus = await (this.prisma as any).issue.groupBy({
      by: ['statusName'],
      where: { projectId },
      _count: {
        id: true,
      },
    });
    
    // 获取项目问题优先级分布
    const issuesByPriority = await (this.prisma as any).issue.groupBy({
      by: ['priorityName'],
      where: { projectId },
      _count: {
        id: true,
      },
    });
    
    // 获取项目问题分配情况
    const issuesByAssignee = await (this.prisma as any).issue.groupBy({
      by: ['assignedToId'],
      where: { projectId },
      _count: {
        id: true,
      },
    });
    
    // 获取分配给用户的详细信息
    const assigneeDetails = await (this.prisma as any).user.findMany({
      where: {
        id: {
          in: issuesByAssignee
            .filter(item => item.assignedToId !== null)
            .map(item => item.assignedToId),
        },
      },
      select: {
        id: true,
        firstname: true,
        lastname: true,
      },
    });
    
    // 合并分配信息
    const issuesByAssigneeWithDetails = issuesByAssignee.map(item => {
      if (item.assignedToId === null) {
        return {
          assigneeId: null,
          assigneeName: '未分配',
          count: item._count.id,
        };
      }
      
      const assignee = assigneeDetails.find(user => user.id === item.assignedToId);
      return {
        assigneeId: item.assignedToId,
        assigneeName: assignee ? `${assignee.firstname} ${assignee.lastname}` : '未知用户',
        count: item._count.id,
      };
    });
    
    // 获取项目最近活动
    const recentIssues = await (this.prisma as any).issue.findMany({
      where: { projectId },
      take: 10,
      orderBy: {
        updatedOn: 'desc',
      },
      include: {
        assignedTo: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
        author: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
      },
    });
    
    // 获取本周创建的问题
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 7);
    
    const issuesCreatedThisWeek = await (this.prisma as any).issue.count({
      where: {
        projectId,
        createdOn: {
          gte: startOfWeek,
          lt: endOfWeek,
        },
      },
    });
    
    // 获取本周解决的问题
    const issuesResolvedThisWeek = await (this.prisma as any).issue.count({
      where: {
        projectId,
        statusName: '已解决',
        updatedOn: {
          gte: startOfWeek,
          lt: endOfWeek,
        },
      },
    });
    
    return {
      project,
      charts: {
        issuesByStatus,
        issuesByPriority,
        issuesByAssignee: issuesByAssigneeWithDetails,
      },
      stats: {
        issuesCreatedThisWeek,
        issuesResolvedThisWeek,
      },
      recent: {
        issues: recentIssues,
      },
    };
  }

  async getUserStats(userId: number) {
    // 获取用户详情
    const user = await (this.prisma as any).user.findUnique({
      where: { id: userId },
      include: {
        _count: {
          select: {
            authoredIssues: true,
            assignedIssues: true,
          },
        },
      },
    });
    
    if (!user) {
      throw new Error('User not found');
    }
    
    // 获取用户创建的问题状态分布
    const authoredIssuesByStatus = await (this.prisma as any).issue.groupBy({
      by: ['statusName'],
      where: { authorId: userId },
      _count: {
        id: true,
      },
    });
    
    // 获取用户分配的问题状态分布
    const assignedIssuesByStatus = await (this.prisma as any).issue.groupBy({
      by: ['statusName'],
      where: { assignedToId: userId },
      _count: {
        id: true,
      },
    });
    
    // 获取用户创建的问题优先级分布
    const authoredIssuesByPriority = await (this.prisma as any).issue.groupBy({
      by: ['priorityName'],
      where: { authorId: userId },
      _count: {
        id: true,
      },
    });
    
    // 获取用户分配的问题优先级分布
    const assignedIssuesByPriority = await (this.prisma as any).issue.groupBy({
      by: ['priorityName'],
      where: { assignedToId: userId },
      _count: {
        id: true,
      },
    });
    
    // 获取用户最近创建的问题
    const recentAuthoredIssues = await (this.prisma as any).issue.findMany({
      where: { authorId: userId },
      take: 10,
      orderBy: {
        createdOn: 'desc',
      },
      include: {
        project: {
          select: {
            name: true,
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
    
    // 获取用户最近分配的问题
    const recentAssignedIssues = await (this.prisma as any).issue.findMany({
      where: { assignedToId: userId },
      take: 10,
      orderBy: {
        updatedOn: 'desc',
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
      },
    });
    
    // 获取本周创建的问题
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 7);
    
    const issuesCreatedThisWeek = await (this.prisma as any).issue.count({
      where: {
        authorId: userId,
        createdOn: {
          gte: startOfWeek,
          lt: endOfWeek,
        },
      },
    });
    
    // 获取本周解决的问题
    const issuesResolvedThisWeek = await (this.prisma as any).issue.count({
      where: {
        assignedToId: userId,
        statusName: '已解决',
        updatedOn: {
          gte: startOfWeek,
          lt: endOfWeek,
        },
      },
    });
    
    return {
      user,
      charts: {
        authoredIssuesByStatus,
        assignedIssuesByStatus,
        authoredIssuesByPriority,
        assignedIssuesByPriority,
      },
      stats: {
        issuesCreatedThisWeek,
        issuesResolvedThisWeek,
      },
      recent: {
        authoredIssues: recentAuthoredIssues,
        assignedIssues: recentAssignedIssues,
      },
    };
  }
}