import { NestFactory } from '@nestjs/core';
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
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 Сервер запущен на http://localhost:${port}`);
}
bootstrap();
