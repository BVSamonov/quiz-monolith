import { MinLength, IsEmail, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import { IRegisterUser } from '../../common/types';

export class CreateUserDto {
  @ApiProperty({
    type: String,
  })
  @IsEmail({}, { message: 'Некорректный email' })
  readonly email: IRegisterUser['email'];

  @ApiProperty({
    type: String,
  })
  @MinLength(6, { message: 'Пароль должен быть не менее 6 символов' })
  readonly password: IRegisterUser['password'];

  @ApiProperty({
    type: String || undefined,
  })
  @IsNotEmpty()
  readonly name: IRegisterUser['name'];
}
