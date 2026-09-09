import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { validateEnv } from './env.validation';

async function bootstrap() {
  try {
    validateEnv(); // ← Проверка перед запуском
  } catch (error) {
    console.error('❌ Ошибка конфигурации:', error.message);
    process.exit(1);
  }

  const app = await NestFactory.create(AppModule);

  // Глобальный pipe для валидации
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Swagger конфигурация
  const config = new DocumentBuilder()
    .setTitle('Quiz Monolith API')
    .setDescription('API документация для приложения Quiz')
    .setVersion('1.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Введите JWT токен',
        in: 'header',
      },
      'access-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 Сервер запущен на http://localhost:${port}`);
  console.log(`📚 Swagger доступен на http://localhost:${port}/api-docs`);
}
bootstrap();
