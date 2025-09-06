import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';

import { TenantService } from '../tenants/tenants.service';
import { LoginUserDto } from './dto/login-user.dto';
import { PasswordService } from './password.service';
import { JwtService } from '@nestjs/jwt';
import { SessionService } from '../session/session.service';
import { Request } from 'express';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    private readonly tenantService: TenantService,
    private readonly passwordService: PasswordService,
    private readonly jwtService: JwtService,
    private readonly sessionService: SessionService,
  ) {}

  async create(dto: CreateUserDto) {
    const tenant = await this.tenantService.getTenantById(dto.tenantId);

    if (!tenant) {
      throw new NotFoundException('Tenant not found');
    }

    const existingUser = await this.getUserByEmail(dto.email);

    if (existingUser) {
      throw new BadRequestException('User already exists');
    }

    const user = this.userRepository.create(dto);

    return this.userRepository.save(user);
  }

  async login(dto: LoginUserDto, req: Request) {
    const user = await this.getUserByEmail(dto.email);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isPasswordValid = await this.passwordService.comparePassword(
      dto.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid password');
    }

    const payload = user;
    const token = await this.jwtService.signAsync(payload);

    const session = await this.sessionService.createSession(
      user.id,
      token,
      req,
    );

    return token;
  }

  async getUserByEmail(email: string) {
    return this.userRepository.findOne({ where: { email } });
  }
}
