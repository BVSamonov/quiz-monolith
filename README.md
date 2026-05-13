Перезапуск контейнеров

docker compose down // Остановка контейнеров
docker compose up -d --build // Запуск контейнеров

Проверить работу 

docker compose logs -f nestjs

Запуск продовой сборки

docker compose -f docker-compose.prod.yml up -d --build

////////////

Что сделал:

- Добавил 2 метода в AuthService (validateUser и refreshToken)

План на следующий заход:

- добавить logout
- реализовать AuthController и AuthModule
- подключить все в App





