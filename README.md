Перезапуск контейнеров

docker compose down // Остановка контейнеров
docker compose up -d --build // Запуск контейнеров

Проверить работу 

docker compose logs -f nestjs

Запуск продовой сборки

docker compose -f docker-compose.prod.yml up -d --build

////////////

Что сделал:

- Добавил swagger

План на следующий заход:

- Проверить работу авторизации в Insomnia





