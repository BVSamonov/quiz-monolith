import { UserRole } from '../enums';

/** Базовый идентификатор пользователя */
export type UserId = string;

/** Email пользователя */
export type UserEmail = string;

/** Хэш пароля */
export type PasswordHash = string;

/** Plain-текст пароля (для входных данных) */
export type PasswordPlain = string;

/** Refresh-токен */
export type RefreshToken = string;

/** Access-токен */
export type AccessToken = string;

/** Интерфейс пользователя (для сервисов) */
export interface IUser {
  id: UserId;
  email: UserEmail;
  passwordHash: PasswordHash;
  role: UserRole;
  refreshToken?: RefreshToken;
  createdAt: Date;
  updatedAt: Date;
}

/** Создание пользователя */
export interface ICreateUser {
  email: UserEmail;
  passwordHash: PasswordHash;
  role?: UserRole;
}

/** Регистрация пользователя */
export interface IRegisterUser {
  email: UserEmail;
  password: PasswordPlain;
  name?: string;
}
