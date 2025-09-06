import { Injectable } from '@nestjs/common';
import { TenantService } from '../tenants/tenants.service';
import { UserService } from '../user/users.service';
import { faker } from '@faker-js/faker';
import { StripePlan } from 'src/enums/tenants.enum';
import { UserRole } from 'src/enums/users.enum';
import { ProjectsService } from '../projects/projects.service';
import { TaskService } from '../tasks/task.service';

@Injectable()
export class SeederService {
  constructor(
    private readonly tenantService: TenantService,
    private readonly userService: UserService,
    private readonly projectService: ProjectsService,
    private readonly taskService: TaskService,
  ) {}

  async seedData(tenantCount: number, userCount: number) {
    for (let i = 0; i < tenantCount; i++) {
      const tenant = await this.tenantService.createTenant({
        name: faker.company.name(),
        isActive: true,
        stripePlan: StripePlan.FREE,
      });

      const adminCount = Math.min(2, Math.floor(userCount * 0.1));
      const managersCount = Math.min(2, Math.floor(userCount * 0.2));
      const regularUsers = userCount - adminCount - managersCount;

      for (let j = 0; j < adminCount; j++) {
        await this.userService.create({
          name: faker.person.fullName(),
          email: faker.internet.email(),
          password: '1234',
          tenantId: tenant.id,
          role: UserRole.ADMIN,
        });
      }

      for (let j = 0; j < managersCount; j++) {
        await this.userService.create({
          name: faker.person.fullName(),
          email: faker.internet.email(),
          password: '1234',
          tenantId: tenant.id,
          role: UserRole.MANAGER,
        });
      }

      for (let j = 0; j < regularUsers; j++) {
        await this.userService.create({
          name: faker.person.fullName(),
          email: faker.internet.email(),
          password: '1234',
          tenantId: tenant.id,
          role: UserRole.USER,
        });
      }
    }
  }
}
