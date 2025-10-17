import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRedmineConfigDto {
  @ApiProperty({ description: 'Redmine服务器地址', example: 'https://redmine.example.com' })
  baseUrl: string;

  @ApiProperty({ description: 'API密钥', example: 'your-api-key-here' })
  apiKey: string;

  @ApiPropertyOptional({ description: '是否激活', example: true, default: true })
  isActive?: boolean;
}

export class UpdateRedmineConfigDto {
  @ApiPropertyOptional({ description: 'Redmine服务器地址', example: 'https://redmine.example.com' })
  baseUrl?: string;

  @ApiPropertyOptional({ description: 'API密钥', example: 'your-api-key-here' })
  apiKey?: string;

  @ApiPropertyOptional({ description: '是否激活', example: true })
  isActive?: boolean;
}