import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Get,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { RefreshDto } from './dto/refresh.dto';
import { IAuthResponse } from '../common/types';
import { User } from '../users/entities/user.entity';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() dto: LoginDto): Promise<IAuthResponse> {
    const user = await this.authService.validateUser(dto);

    if (!user) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

    return this.authService.login(user);
  }

  @Post('register')
  async register(@Body() dto: RegisterDto): Promise<IAuthResponse> {
    return this.authService.register(dto);
  }

  @Post('refresh')
  async refresh(@Body() dto: RefreshDto): Promise<IAuthResponse> {
    return this.authService.refreshToken(dto.refreshToken);
  }

  @Post('logout')
  @UseGuards(AuthGuard('jwt'))
  async logout(@Request() req: { user: User }): Promise<{ message: string }> {
    await this.authService.logout(req.user.id);
    return { message: 'Успешный выход' };
  }

  @Get('me')
  @UseGuards(AuthGuard('jwt'))
  async getProfile(
    @Request() req: { user: User },
  ): Promise<Omit<User, 'passwordHash' | 'refreshToken'>> {
    const { passwordHash, refreshToken, ...result } = req.user;
    return result;
  }
}
