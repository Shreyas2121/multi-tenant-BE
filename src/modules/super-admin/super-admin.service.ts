import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { env } from 'src/config/env';

@Injectable()
export class SuperAdminService {
  constructor(private jwtService: JwtService) {}

  async login(key: string) {
    if (key !== env.superAdminKey) {
      throw new UnauthorizedException('Invalid Admin key');
    }

    const payload = {
      sub: 'super-admin',
      role: 'super-admin',
    };

    const token = await this.jwtService.signAsync(payload, {
      secret: env.jwtSecret,
    });

    return token;
  }
}
