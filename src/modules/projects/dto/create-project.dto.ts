import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateProjectDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Project title',
    example: 'Project 1',
  })
  title: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    description: 'Project description',
    example: 'Project description',
  })
  description?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Tenant ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  tenantId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Created by',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  createdBy: string;
}
