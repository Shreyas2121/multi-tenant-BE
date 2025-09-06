import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { SuperAdminService } from './super-admin.service';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SuperAdminGuard } from 'src/guards/super-admin.guard';
import { SuperAdminLoginDto } from './dto/login.dto';

@ApiTags('super-admin')
@Controller('/super-admin')
export class SuperAdminController {
  constructor(private readonly superAdminService: SuperAdminService) {}

  @Post('login')
  async login(@Body() body: SuperAdminLoginDto) {
    const token = await this.superAdminService.login(body.key);

    return {
      token,
    };
  }

  @Get('/test')
  @UseGuards(SuperAdminGuard)
  @ApiBearerAuth()
  async test() {
    return {
      message: 'Hello World',
    };
  }
}
