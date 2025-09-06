import { Module } from '@nestjs/common';
import { SeederController } from './seeder.controller';
import { SeederService } from './seeder.service';
import { TenantService } from '../tenants/tenants.service';
import { UserService } from '../user/users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tenant } from 'src/entities/tenant.entity';
import { User } from 'src/entities/user.entity';
import { AuthModule } from '../auth.module';
import { PasswordService } from '../user/password.service';

@Module({
  imports: [TypeOrmModule.forFeature([Tenant, User]), AuthModule],
  controllers: [SeederController],
  providers: [SeederService, TenantService, UserService, PasswordService],
})
export class SeederModule {}
