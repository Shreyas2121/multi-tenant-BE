import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { SuperAdminGuard } from 'src/guards/super-admin.guard';
import { TenantService } from '../tenants/tenants.service';
import { CreateTenantDto } from '../tenants/dto/create-tenant.dto';
import { UpdateTenantDto } from '../tenants/dto/update-tenant.dto';

@ApiTags('super-admin')
@ApiBearerAuth()
@UseGuards(SuperAdminGuard)
@Controller('/super-admin/tenants')
export class SuperAdminTenantsController {
  constructor(private readonly tenantService: TenantService) {}

  @Post()
  async create(@Body() dto: CreateTenantDto) {
    const tenant = await this.tenantService.createTenant(dto);
    return {
      message: 'Tenant created successfully',
      data: tenant,
    };
  }

  @Get()
  async getTenants() {
    const tenants = await this.tenantService.getTenants();
    return tenants;
  }

  @Get(':id')
  async getTenantById(@Param('id') id: string) {
    const tenant = await this.tenantService.getTenantById(id);
    return tenant;
  }

  @Put(':id')
  async updateTenant(@Param('id') id: string, @Body() dto: UpdateTenantDto) {
    const tenant = await this.tenantService.updateTenant(id, dto);
    return tenant;
  }

  @Delete(':id')
  async deleteTenant(@Param('id') id: string) {
    const tenant = await this.tenantService.deleteTenant(id);
    return tenant;
  }
}
