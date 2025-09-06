// super-admin/dto/login.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class SuperAdminLoginDto {
  @ApiProperty({
    description: 'Secret key for Super Admin login',
    example: 'super-secret-key',
  })
  key: string;
}
