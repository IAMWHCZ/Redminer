import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ConfigService } from '../services/config.service';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';

@ApiTags('config')
@Controller('admin/config')
export class ConfigController {
  constructor(private readonly configService: ConfigService) {}

  @Get()
  @ApiOperation({ summary: '获取所有配置' })
  async getAllConfigs() {
    return this.configService.getAllConfigs();
  }

  @Get('system')
  @ApiOperation({ summary: '获取系统设置' })
  async getSystemSettings() {
    return this.configService.getSystemSettings();
  }

  @Get(':key')
  @ApiOperation({ summary: '根据键获取配置' })
  @ApiParam({ name: 'key', description: '配置键' })
  async getConfigByKey(@Param('key') key: string) {
    return this.configService.getConfigByKey(key);
  }

  @Post()
  @ApiOperation({ summary: '创建新配置' })
  @ApiBody({ 
    schema: {
      type: 'object',
      properties: {
        key: { type: 'string', description: '配置键' },
        value: { type: 'string', description: '配置值' },
        description: { type: 'string', description: '配置描述' }
      },
      required: ['key', 'value']
    }
  })
  async createConfig(@Body() body: { key: string; value: string; description?: string }) {
    return this.configService.createConfig(body.key, body.value, body.description);
  }

  @Put('system')
  @ApiOperation({ summary: '更新系统设置' })
  @ApiBody({ 
    schema: {
      type: 'object',
      description: '系统设置键值对'
    }
  })
  async updateSystemSettings(@Body() settings: Record<string, any>) {
    return this.configService.updateSystemSettings(settings);
  }

  @Put(':key')
  @ApiOperation({ summary: '更新配置' })
  @ApiParam({ name: 'key', description: '配置键' })
  @ApiBody({ 
    schema: {
      type: 'object',
      properties: {
        value: { type: 'string', description: '配置值' },
        description: { type: 'string', description: '配置描述' }
      },
      required: ['value']
    }
  })
  async updateConfig(
    @Param('key') key: string,
    @Body() body: { value: string; description?: string },
  ) {
    return this.configService.updateConfig(key, body.value, body.description);
  }

  @Delete(':key')
  @ApiOperation({ summary: '删除配置' })
  @ApiParam({ name: 'key', description: '配置键' })
  async deleteConfig(@Param('key') key: string) {
    return this.configService.deleteConfig(key);
  }
}