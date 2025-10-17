import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { PrismaService } from './prisma.service';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class RedmineService {
  constructor(
    private readonly httpService: HttpService,
    private readonly prisma: PrismaService,
  ) {}

  async getRedmineConfig() {
    const config = await (this.prisma as any).redmineConfig.findFirst({
      where: { isActive: true },
    });
    
    if (!config) {
      throw new Error('No active Redmine configuration found');
    }
    
    return config;
  }

  async syncProjects() {
    const config = await this.getRedmineConfig();
    const { data } = await firstValueFrom(
      this.httpService.get(`${config.baseUrl}/projects.json`, {
        headers: {
          'X-Redmine-API-Key': config.apiKey,
        },
      }),
    );

    const projects = data.projects;

    for (const project of projects) {
      await (this.prisma as any).project.upsert({
        where: { redmineId: project.id },
        update: {
          name: project.name,
          identifier: project.identifier,
          description: project.description,
          status: project.status,
        },
        create: {
          redmineId: project.id,
          name: project.name,
          identifier: project.identifier,
          description: project.description,
          status: project.status,
        },
      });
    }

    return projects;
  }

  async syncUsers() {
    const config = await this.getRedmineConfig();
    const { data } = await firstValueFrom(
      this.httpService.get(`${config.baseUrl}/users.json`, {
        headers: {
          'X-Redmine-API-Key': config.apiKey,
        },
      }),
    );

    const users = data.users;

    for (const user of users) {
      await (this.prisma as any).user.upsert({
        where: { redmineId: user.id },
        update: {
          login: user.login,
          firstname: user.firstname,
          lastname: user.lastname,
          mail: user.mail,
          lastLoginOn: user.last_login_on ? new Date(user.last_login_on) : null,
        },
        create: {
          redmineId: user.id,
          login: user.login,
          firstname: user.firstname,
          lastname: user.lastname,
          mail: user.mail,
          createdOn: new Date(user.created_on),
          lastLoginOn: user.last_login_on ? new Date(user.last_login_on) : null,
        },
      });
    }

    return users;
  }

  async syncIssues(projectId?: number) {
    const config = await this.getRedmineConfig();
    let url = `${config.baseUrl}/issues.json`;
    
    if (projectId) {
      url += `?project_id=${projectId}`;
    }

    const { data } = await firstValueFrom(
      this.httpService.get(url, {
        headers: {
          'X-Redmine-API-Key': config.apiKey,
        },
      }),
    );

    const issues = data.issues;

    for (const issue of issues) {
      // 确保项目存在
      const project = await (this.prisma as any).project.findUnique({
        where: { redmineId: issue.project.id },
      });

      if (!project) {
        // 如果项目不存在，创建它
        await (this.prisma as any).project.create({
          data: {
            redmineId: issue.project.id,
            name: issue.project.name,
            identifier: issue.project.identifier,
          },
        });
      }

      // 确保用户存在
      if (issue.author) {
        const author = await (this.prisma as any).user.findUnique({
          where: { redmineId: issue.author.id },
        });

        if (!author) {
          await (this.prisma as any).user.create({
            data: {
              redmineId: issue.author.id,
              login: issue.author.name,
              firstname: issue.author.name.split(' ')[0] || '',
              lastname: issue.author.name.split(' ')[1] || '',
              mail: '',
            },
          });
        }
      }

      if (issue.assigned_to) {
        const assignedTo = await (this.prisma as any).user.findUnique({
          where: { redmineId: issue.assigned_to.id },
        });

        if (!assignedTo) {
          await (this.prisma as any).user.create({
            data: {
              redmineId: issue.assigned_to.id,
              login: issue.assigned_to.name,
              firstname: issue.assigned_to.name.split(' ')[0] || '',
              lastname: issue.assigned_to.name.split(' ')[1] || '',
              mail: '',
            },
          });
        }
      }

      // 创建或更新问题
      await (this.prisma as any).issue.upsert({
        where: { redmineId: issue.id },
        update: {
          subject: issue.subject,
          description: issue.description,
          projectId: project?.id || (await (this.prisma as any).project.findFirst({ where: { redmineId: issue.project.id } }))?.id || 0,
          statusId: issue.status.id,
          statusName: issue.status.name,
          priorityId: issue.priority.id,
          priorityName: issue.priority.name,
          assignedToId: issue.assigned_to?.id || null,
          authorId: issue.author?.id || null,
          updatedOn: new Date(issue.updated_on),
        },
        create: {
          redmineId: issue.id,
          subject: issue.subject,
          description: issue.description,
          projectId: project?.id || (await (this.prisma as any).project.findFirst({ where: { redmineId: issue.project.id } }))?.id || 0,
          statusId: issue.status.id,
          statusName: issue.status.name,
          priorityId: issue.priority.id,
          priorityName: issue.priority.name,
          assignedToId: issue.assigned_to?.id || null,
          authorId: issue.author?.id || null,
          createdOn: new Date(issue.created_on),
          updatedOn: new Date(issue.updated_on),
        },
      });
    }

    return issues;
  }
}