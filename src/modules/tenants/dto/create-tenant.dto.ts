import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { StripePlan } from 'src/enums/tenants.enum';

export class CreateTenantDto {
  @ApiProperty({
    type: String,
    description: 'The name of the tenant',
    example: 'Tenant 1',
  })
  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => value.trim().toLowerCase())
  name: string;

  @ApiProperty({ enum: StripePlan, required: false, default: StripePlan.FREE })
  @IsEnum(StripePlan)
  @IsOptional()
  stripePlan?: StripePlan = StripePlan.FREE;

  @ApiProperty({ required: false, default: true })
  @IsOptional()
  isActive?: boolean = true;
}
