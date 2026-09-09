import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { UserResponseDto } from '../../dto/user-response.dto';
import { CreateUserDto } from '../../dto/create-user.dto';

export function ApiPostCreateUser() {
  return applyDecorators(
    ApiOperation({
      summary: 'Создание нового пользователя',
      description:
        'Создает нового пользователя с заданным email, паролем и ролью.',
    }),
    ApiBody({
      type: CreateUserDto,
      description: 'Данные для создания пользователя',
    }),
    ApiResponse({
      status: 201,
      description: 'Пользователь успешно создан',
      type: UserResponseDto,
    }),
    ApiResponse({
      status: 400,
      description: 'Неверные данные запроса',
      schema: {
        example: {
          statusCode: 400,
          message: [
            'email must be an email',
            'password must be longer than 6 characters',
          ],
          error: 'Bad Request',
        },
      },
    }),
    ApiResponse({
      status: 409,
      description: 'Пользователь с таким email уже существует',
      schema: {
        example: {
          statusCode: 409,
          message: 'Пользователь с таким `email` уже существует',
          error: 'Conflict',
        },
      },
    }),
  );
}
