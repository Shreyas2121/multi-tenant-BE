import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { env } from 'src/config/env';

@Module({
  imports: [
    JwtModule.register({
      secret: env.jwtSecret,
    }),
  ],
  exports: [JwtModule],
})
export class AuthModule {}
