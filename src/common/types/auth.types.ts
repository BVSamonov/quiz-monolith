import { UserRole } from '../enums';
import { UserId, UserEmail, RefreshToken, AccessToken } from './user.types';

/** Данные для JWT */
export interface IJwtPayload {
  sub: UserId;
  email: UserEmail;
  role: UserRole;
}

/** Результат авторизации */
export interface IAuthResponse {
  accessToken: AccessToken;
  refreshToken: RefreshToken;
  user: {
    id: UserId;
    email: UserEmail;
    role: UserRole;
  };
}

/** Данные для входа */
export interface ILoginUser {
  email: UserEmail;
  password: string;
}

/** Данные для обновления токена */
export interface IRefreshToken {
  refreshToken: RefreshToken;
}

/** Данные для выхода */
export interface ILogoutUser {
  userId: UserId;
}
