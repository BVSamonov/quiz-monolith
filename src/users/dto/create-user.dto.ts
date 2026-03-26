import {
    MinLength,
    IsEmail,
} from "class-validator"



export class CreateUserDto {
  @IsEmail({}, { message: 'Некорректный email' })
  readonly email: string;

  @MinLength(6, { message: 'Пароль должен быть не менее 6 символов' })
  readonly password: string;
}
