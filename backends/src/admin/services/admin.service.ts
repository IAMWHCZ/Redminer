import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { CreateRedmineConfigDto } from '../dto/redmine-config.dto';
import { UpdateRedmineConfigDto } from '../dto/redmine-config.dto';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async getRedmineConfig() {
    const config = await (this.prisma as any).redmineConfig.findFirst({
      where: { isActive: true },
    });
    
    if (!config) {
      // 如果数据库中没有配置，返回环境变量中的配置
      return {
        id: 0,
        baseUrl: process.env.REDMINE_BASE_URL || 'http://10.0.0.19/redmine',
        apiKey: process.env.REDMINE_API_KEY || 'f535b52af8094c48b7d646946d717152ccc2903c',
        isActive: true,
      };
    }
    
    return config;
  }

  async createRedmineConfig(createRedmineConfigDto: CreateRedmineConfigDto) {
    // 先将所有现有配置设为非活跃状态
    await (this.prisma as any).redmineConfig.updateMany({
      where: { isActive: true },
      data: { isActive: false },
    });
    
    // 创建新配置
    return (this.prisma as any).redmineConfig.create({
      data: {
        ...createRedmineConfigDto,
        isActive: true,
      },
    });
  }

  async updateRedmineConfig(id: number, updateRedmineConfigDto: UpdateRedmineConfigDto) {
    return (this.prisma as any).redmineConfig.update({
      where: { id },
      data: updateRedmineConfigDto,
    });
  }

  async removeRedmineConfig(id: number) {
    return (this.prisma as any).redmineConfig.delete({
      where: { id },
    });
  }

  async getDashboard() {
    const totalProjects = await (this.prisma as any).project.count();
    const totalIssues = await (this.prisma as any).issue.count();
    
    // 获取本周已解决的数目数量
    const now = new Date();
    const lastWednesday = new Date(now);
    lastWednesday.setDate(now.getDate() - ((now.getDay() + 4) % 7 || 7));
    lastWednesday.setHours(0, 0, 0, 0);
    
    const nextWednesday = new Date(lastWednesday);
    nextWednesday.setDate(lastWednesday.getDate() + 7);
    
    const resolvedIssuesThisWeek = await (this.prisma as any).issue.count({
      where: {
        statusName: '已解决',
        updatedOn: {
          gte: lastWednesday,
          lt: nextWednesday,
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
    
    // 获取最近活动
    const recentActivities = await (this.prisma as any).activity.findMany({
      take: 10,
      orderBy: {
        createdAt: 'desc',
      },
    });
    
    return {
      totalProjects,
      totalIssues,
      resolvedIssuesThisWeek,
      pendingIssues,
      recentActivities,
    };
  }

  async getUsers() {
    return (this.prisma as any).user.findMany({
      select: {
        id: true,
        redmineId: true,
        login: true,
        firstname: true,
        lastname: true,
        mail: true,
        createdOn: true,
        lastLoginOn: true,
      },
    });
  }

  async getProjects() {
    return (this.prisma as any).project.findMany({
      include: {
        _count: {
          select: {
            issues: true,
          },
        },
      },
    });
  }

  async getIssues(projectId?: string) {
    if (projectId) {
      return (this.prisma as any).issue.findMany({
        where: {
          projectId: parseInt(projectId, 10),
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
    }
    
    return (this.prisma as any).issue.findMany({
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
  }
}