import * as dotenv from 'dotenv';
import * as fs from 'fs';

const ENV_FILE = '.env';

export function validateEnv() {
  // Проверяем, существует ли файл
  if (!fs.existsSync(ENV_FILE)) {
    throw new Error(
      `Файл окружения "${ENV_FILE}" не найден. ` +
        `Пожалуйста, создайте его на основе ".env.example".`,
    );
  }

  // Загружаем переменные
  const result = dotenv.config({ path: ENV_FILE });
  if (result.error) {
    throw new Error(`Ошибка загрузки .env: ${result.error.message}`);
  }

  // Проверяем обязательные переменные
  const required = [
    'DB_HOST',
    'DB_PORT',
    'DB_USERNAME',
    'DB_PASSWORD',
    'DB_NAME',
    'PORT',
    'NODE_ENV',
    'JWT_SECRET',
  ];

  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(`Отсутствуют переменные в .env: ${missing.join(', ')}`);
  }
}
