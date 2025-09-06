import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { SuperAdminModule } from './modules/super-admin/super-admin.module';
import { SeederModule } from './modules/seed/seeder.module';

@Module({
  imports: [DatabaseModule, SuperAdminModule, SeederModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
