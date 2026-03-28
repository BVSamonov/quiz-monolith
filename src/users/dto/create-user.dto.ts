import {
    MinLength,
    IsEmail,
    IsNotEmpty
} from "class-validator"

import { IRegisterUser } from '../../common/types'



export class CreateUserDto {
  @IsEmail({}, { message: 'Некорректный email' })
  readonly email: IRegisterUser['email'];

  @MinLength(6, { message: 'Пароль должен быть не менее 6 символов' })
  readonly password: IRegisterUser['password'];

  @IsNotEmpty()
  readonly name: IRegisterUser['name'];
}
