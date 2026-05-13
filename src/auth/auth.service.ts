import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { User } from '../users/entities/user.entity';
import {
  IAuthResponse,
  IJwtPayload,
  ILoginUser,
  RefreshToken,
  UserId,
} from '../common/types';
import { TokenExpiration } from './enums';
import { CreateUserDto } from '../users/dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(user: User): Promise<IAuthResponse> {
    const payload: IJwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: TokenExpiration.ACCESS_TOKEN,
    });

    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: TokenExpiration.REFRESH_TOKEN,
    });

    await this.usersService.saveRefreshToken(user.id, refreshToken);

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    };
  }

  async register(dto: CreateUserDto): Promise<IAuthResponse> {
    const user = await this.usersService.createUser(dto);

    return this.login(user);
  }

  async validateUser({ email, password }: ILoginUser): Promise<User | null> {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      return null;
    }

    return user;
  }

  async refreshToken(token: RefreshToken): Promise<IAuthResponse> {
    let payload: IJwtPayload;

    try {
      payload = this.jwtService.verify<IJwtPayload>(token);
    } catch (error) {
      throw new UnauthorizedException('Недействительный токен');
    }

    const userId = payload.sub;
    const user = await this.usersService.findById(userId);

    if (!user) {
      throw new UnauthorizedException('Пользователь не найден');
    }

    const isValidToken = await this.usersService.isRefreshTokenValid(
      user.id,
      token,
    );

    if (!isValidToken) {
      throw new UnauthorizedException('Токен был отозван');
    }

    return this.login(user);
  }

  async logout(userId: UserId): Promise<void> {
    await this.usersService.removeRefreshToken(userId);
  }
}
