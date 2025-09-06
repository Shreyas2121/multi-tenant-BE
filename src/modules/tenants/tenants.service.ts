import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Tenant } from 'src/entities/tenant.entity';
import { Repository } from 'typeorm';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { UpdateTenantDto } from './dto/update-tenant.dto';

@Injectable()
export class TenantService {
  constructor(
    @InjectRepository(Tenant)
    private readonly tenantRepository: Repository<Tenant>,
  ) {}

  async createTenant(dto: CreateTenantDto) {
    const tenant = this.tenantRepository.create(dto);
    return this.tenantRepository.save(tenant);
  }

  async getTenants() {
    return this.tenantRepository.find();
  }

  async getTenantById(id: string) {
    return this.tenantRepository.findOne({ where: { id } });
  }

  async updateTenant(id: string, dto: UpdateTenantDto) {
    const tenant = await this.getTenantById(id);
    if (!tenant) {
      throw new NotFoundException('Tenant not found');
    }
    return this.tenantRepository.update(id, dto);
  }

  async deleteTenant(id: string) {
    const tenant = await this.getTenantById(id);
    if (!tenant) {
      throw new NotFoundException('Tenant not found');
    }
    return this.tenantRepository.delete(id);
  }
}
