import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { env } from 'src/config/env';
import { SuperAdminController } from './super-admin.controller';
import { SuperAdminService } from './super-admin.service';
import { TenantsModule } from '../tenants/tenants.module';
import { SuperAdminTenantsController } from './tenants.controller';

import { AuthModule } from '../auth.module';

@Module({
  imports: [AuthModule, TenantsModule],
  controllers: [SuperAdminController, SuperAdminTenantsController],
  providers: [SuperAdminService],
})
export class SuperAdminModule {}
