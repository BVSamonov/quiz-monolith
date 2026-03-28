import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto'
import { LoginDto } from './dto/login.dto'

@Injectable()
export class AuthService {
  constructor( private readonly usersService: UsersService, private readonly jwtService: JwtService){}

  async register(userDate: RegisterDto) {
    const hashedPassword = await bcrypt.hash(userDate.password, 10);
    const user = this.usersService.createUser({
      email: userDate.email,
      password: hashedPassword,
    })
  }

    async login(user: LoginDto) {
    const payload = { sub: user, email: user.email };
    const accessToken = this.jwtService.sign(payload, { expiresIn: '15m' });
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });
    // Сохранить refreshToken в БД (или в Redis) для последующей инвалидации
    await this.usersService.saveRefreshToken(user.id, refreshToken);
    return { accessToken, refreshToken };
  }
}