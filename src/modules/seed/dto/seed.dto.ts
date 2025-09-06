import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, Min, Max, IsNotEmpty } from 'class-validator';

export class SeedDataDto {
  @ApiProperty({
    description: 'Number of tenants to create',
    example: 3,
    minimum: 1,
    maximum: 20,
    required: true,
    default: 3,
  })
  @IsNumber()
  @Min(1)
  @Max(20)
  @IsNotEmpty()
  tenants: number;

  @ApiProperty({
    description: 'Number of users to create per tenant',
    example: 5,
    minimum: 1,
    maximum: 20,
    required: true,
    default: 5,
  })
  @IsNumber()
  @Min(1)
  @Max(20)
  @IsNotEmpty()
  usersPerTenant: number;
}
