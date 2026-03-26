# Этап 1: Сборка
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

COPY . .
RUN yarn build


# Этап 2: Продакшен-образ
FROM node:20-alpine AS runner

WORKDIR /usr/src/app

# Копируем только production-зависимости
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --production

# Копируем скомпилированный код из этапа builder
COPY --from=builder /usr/src/app/dist ./dist

# Устанавливаем права (если есть entrypoint.sh)
RUN chmod +x entrypoint.sh || true

EXPOSE 3000

CMD ["node", "dist/main"]