import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import axios from 'axios';
import { Request } from 'express';
import { env } from 'src/config/env';
import { Session } from 'src/entities/session.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SessionService {
  constructor(
    @InjectRepository(Session)
    private readonly sessionRepository: Repository<Session>,
  ) {}

  async createSession(userId: string, token: string, req: Request) {
    const ipAddress = this.extractIpAddress(req);
    const location = await this.getLocationFromIp(ipAddress);
    const userAgent = req.headers['user-agent'] || 'Unknown';

    const tokenHash = await this.hashToken(token);

    const session = this.sessionRepository.create({
      userId,
      tokenHash,
      ipAddress,
      userAgent,
      location,
      lastActivity: new Date(),
    });

    return this.sessionRepository.save(session);
  }

  async getActiveSessions(userId: string, currentToken?: string) {
    const sessions = await this.sessionRepository.find({
      where: { userId, isActive: true },
      order: { lastActivity: 'DESC' },
    });

    // Avoid returning tokenHash to client
    const sanitized = await Promise.all(
      sessions.map(async (s) => {
        let isCurrent = false;
        if (currentToken) {
          try {
            isCurrent = await bcrypt.compare(currentToken, s.tokenHash);
          } catch (err) {
            console.error('bcrypt.compare failed', err);
          }
        }
        const { tokenHash, ...rest } = s as any;
        return { ...rest, isCurrentSession: isCurrent };
      }),
    );

    return sanitized;
  }

  private extractIpAddress(req: Request): string {
    const forwarded = req.headers['x-forwarded-for'];
    if (typeof forwarded === 'string') {
      return forwarded.split(',')[0];
    }
    return req.ip || req.socket.remoteAddress || 'Unknown';
  }

  private async deleteSession(sessionId: string) {
    return this.sessionRepository.update(sessionId, { isActive: false });
  }

  private async getLocationFromIp(ipAddress: string) {
    if (ipAddress === '127.0.0.1' || ipAddress === '::1') {
      return 'Localhost';
    }

    if (ipAddress === 'Unknown') {
      return 'Unknown';
    }

    try {
      const response = await axios.get(
        `http://api.ipapi.com/api/${ipAddress}`,
        {
          params: {
            access_key: env.ipapiAPIKey,
          },
        },
      );

      return `${response.data.city} ${response.data.country_name}`;
    } catch (err) {
      throw new InternalServerErrorException('Failed to get location from IP');
    }
  }

  private async hashToken(token: string) {
    return bcrypt.hash(token, 10);
  }
}
