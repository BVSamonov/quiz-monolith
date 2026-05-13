import { IsEmail, IsString, MinLength } from 'class-validator';
import { ILoginUser } from '../../common/types';

export class LoginDto {
  @IsEmail({}, { message: 'Некорректный email' })
  readonly email: ILoginUser['email'];

  @IsString()
  @MinLength(6, { message: 'Пароль должен быть не менее 6 символов' })
  readonly password: ILoginUser['password'];
}
