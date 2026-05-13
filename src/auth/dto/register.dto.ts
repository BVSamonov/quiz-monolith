import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ILoginUser, IRegisterUser } from '../../common/types';

export class RegisterDto {
  @IsEmail({}, { message: 'Некорректный email' })
  readonly email: ILoginUser['email'];

  @IsString()
  @MinLength(6, { message: 'Пароль должен быть не менее 6 символов' })
  readonly password: ILoginUser['password'];

  @IsNotEmpty()
  readonly name: IRegisterUser['name'];
}
