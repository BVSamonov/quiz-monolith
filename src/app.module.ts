import { Module } from '@nestjs/common';
import { PostgresModule } from './database/postgres.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [PostgresModule, UsersModule, AuthModule],
})
export class AppModule {}
