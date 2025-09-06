import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { SeederService } from './seeder.service';
import { SeedDataDto } from './dto/seed.dto';

@ApiTags('seed')
@Controller('/seed')
export class SeederController {
  constructor(private readonly seederService: SeederService) {}

  @Post()
  @ApiOperation({
    summary: 'Seed the database with test data',
    description: 'This endpoint is used to seed the database with test data',
  })
  @ApiResponse({
    status: 200,
    description: 'The database has been seeded with test data',
  })
  async seedData(@Body() dto: SeedDataDto) {
    const startTime = Date.now();

    await this.seederService.seedData(dto.tenants, dto.usersPerTenant);
    return {
      message: 'Database seeded successfully',
      duration: Date.now() - startTime,
    };
  }
}
