import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Injectable()
export class ConfigService {
  constructor(private readonly prisma: PrismaService) {}

  async getRedmineConfig() {
    const config = await (this.prisma as any).redmineConfig.findFirst();
    if (!config) {
      throw new Error('Redmine configuration not found');
    }
    return config;
  }

  async updateRedmineConfig(data: {
    url?: string;
    apiKey?: string;
    defaultProjectId?: number;
    syncEnabled?: boolean;
    syncInterval?: number;
  }) {
    const existingConfig = await (this.prisma as any).redmineConfig.findFirst();

    if (existingConfig) {
      return await (this.prisma as any).redmineConfig.update({
        where: { id: existingConfig.id },
        data,
      });
    } else {
      return await (this.prisma as any).redmineConfig.create({
        data,
      });
    }
  }

  async getSystemConfig() {
    const config = await (this.prisma as any).config.findFirst();
    if (!config) {
      throw new Error('System configuration not found');
    }
    return config;
  }

  async updateSystemConfig(data: {
    siteName?: string;
    siteDescription?: string;
    adminEmail?: string;
    timezone?: string;
    dateFormat?: string;
    timeFormat?: string;
    language?: string;
  }) {
    const existingConfig = await (this.prisma as any).config.findFirst();

    if (existingConfig) {
      return await (this.prisma as any).config.update({
        where: { id: existingConfig.id },
        data,
      });
    } else {
      return await (this.prisma as any).config.create({
        data,
      });
    }
  }

  async getAllConfigs() {
    return await (this.prisma as any).config.findMany();
  }

  async getSystemSettings() {
    return await this.getSystemConfig();
  }

  async getConfigByKey(key: string) {
    const config = await (this.prisma as any).config.findFirst({
      where: { key }
    });
    
    if (!config) {
      throw new Error(`Configuration with key '${key}' not found`);
    }
    
    return config;
  }

  async createConfig(key: string, value: string, description?: string) {
    // 检查是否已存在相同key的配置
    const existingConfig = await (this.prisma as any).config.findFirst({
      where: { key }
    });
    
    if (existingConfig) {
      throw new Error(`Configuration with key '${key}' already exists`);
    }
    
    return await (this.prisma as any).config.create({
      data: {
        key,
        value,
        description
      }
    });
  }

  async updateSystemSettings(settings: Record<string, any>) {
    // 将settings对象转换为适合数据库的格式
    const updateData: any = {};
    
    // 这里可以根据实际需求处理settings中的字段
    Object.keys(settings).forEach(key => {
      updateData[key] = settings[key];
    });
    
    return await this.updateSystemConfig(updateData);
  }

  async updateConfig(key: string, value: string, description?: string) {
    const config = await (this.prisma as any).config.findFirst({
      where: { key }
    });
    
    if (!config) {
      throw new Error(`Configuration with key '${key}' not found`);
    }
    
    return await (this.prisma as any).config.update({
      where: { id: config.id },
      data: {
        value,
        description
      }
    });
  }

  async deleteConfig(key: string) {
    const config = await (this.prisma as any).config.findFirst({
      where: { key }
    });
    
    if (!config) {
      throw new Error(`Configuration with key '${key}' not found`);
    }
    
    return await (this.prisma as any).config.delete({
      where: { id: config.id }
    });
  }
}