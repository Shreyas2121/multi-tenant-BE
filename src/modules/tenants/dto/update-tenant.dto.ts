import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsOptional, IsString } from 'class-validator';

export class UpdateTenantDto {
  @ApiProperty({
    type: String,
    description: 'The name of the tenant',
    example: 'Tenant 1',
  })
  @IsString()
  @Transform(({ value }) => value.trim().toLowerCase())
  @IsOptional()
  name?: string;

  @ApiProperty({ required: false, default: true })
  @IsOptional()
  isActive?: boolean = true;
}
