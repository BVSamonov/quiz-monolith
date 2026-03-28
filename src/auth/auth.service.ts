import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto'
import { LoginDto } from './dto/login.dto'
import { User } from 'src/users/entities/user.entity'
import { IAuthResponse, IJwtPayload } from '../common/types'
import { TokenExpiration } from './enums'
import { CreateUserDto } from '../users/dto/create-user.dto'


@Injectable()
export class AuthService {
  constructor( private readonly usersService: UsersService, private readonly jwtService: JwtService){}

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
}