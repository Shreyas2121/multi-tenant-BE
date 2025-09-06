import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Super Admin API')
    .setDescription('API documentation for Super Admin')
    .setVersion('1.0')
    .addTag('super-admin') // optional tagging
    .addTag('seed')
    .addBearerAuth(
      // ✅ This enables the lock icon
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        in: 'header',
      },
    )
    .build();

  const document = SwaggerModule.createDocument(app, config, {
    include: [
      (await import('./modules/super-admin/super-admin.module'))
        .SuperAdminModule,
      (await import('./modules/seed/seeder.module')).SeederModule,
    ],
  });

  SwaggerModule.setup('docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
