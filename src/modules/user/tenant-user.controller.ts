import { Body, Controller, Post, Request, UseGuards } from '@nestjs/common';
import { UserService } from './users.service';
import { PasswordService } from './password.service';
import { CreateUserDto } from './dto/create-user.dto';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles } from 'src/decorators/role.decorator';
import { UserRole } from 'src/enums/users.enum';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateUserTenantDto } from './dto/create-user-tenant.dto';
import { AuthGuard } from 'src/guards/auth.guard';

@ApiTags('tenant-users')
@ApiBearerAuth()
@Controller('tenant-users')
export class TenantUserController {
  constructor(
    private readonly userService: UserService,
    private readonly passwordService: PasswordService,
  ) {}

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  async createUser(
    @Body() dto: CreateUserTenantDto,
    @Request() req: Request & { user: any },
  ) {
    await this.userService.create({
      ...dto,
      password: this.passwordService.generateTempPassword(),
      tenantId: req.user.tenantId,
    });

    return {
      message: 'User created successfully',
    };
  }
}
