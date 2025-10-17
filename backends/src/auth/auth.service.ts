import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async validateUser(username: string, pass: string): Promise<any> {
    // 这里应该从数据库验证用户
    // 暂时使用硬编码的管理员账户
    if (username === 'admin' && pass === 'admin123') {
      return { userId: 1, username: 'admin', role: 'admin' };
    }
    
    // 这里可以添加从数据库验证用户的逻辑
    // const user = await this.usersService.findOne(username);
    // if (user && await bcrypt.compare(pass, user.password)) {
    //   const { password, ...result } = user;
    //   return result;
    // }
    
    return null;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.userId, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.userId,
        username: user.username,
        role: user.role,
      },
    };
  }

  async verifyToken(token: string): Promise<any> {
    try {
      const decoded = this.jwtService.verify(token, {
        secret: this.configService.get<string>('JWT_SECRET', 'default-secret'),
      });
      return decoded;
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}