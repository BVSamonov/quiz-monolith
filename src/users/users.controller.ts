import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  NotFoundException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
} from '@nestjs/swagger';
import { plainToInstance } from 'class-transformer';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { IUser } from '../common/types';
import { UpdateUserDto } from './dto/update-user.dto';

@ApiTags('👥 Пользователи')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({
    summary: 'Создание нового пользователя',
    description: 'Создает нового пользователя с заданным email, паролем и ролью.',
  })
  @ApiBody({
    type: CreateUserDto,
    description: 'Данные для создания пользователя',
  })
  @ApiResponse({
    status: 201,
    description: 'Пользователь успешно создан',
    type: UserResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Неверные данные запроса',
    schema: {
      example: {
        statusCode: 400,
        message: ['email must be an email', 'password must be longer than 6 characters'],
        error: 'Bad Request',
      },
    },
  })
  @ApiResponse({
    status: 409,
    description: 'Пользователь с таким email уже существует',
    schema: {
      example: {
        statusCode: 409,
        message: 'Пользователь с таким `email` уже существует',
        error: 'Conflict',
      },
    },
  })
  async createUser(@Body() dto: CreateUserDto): Promise<UserResponseDto> {
    const user = await this.usersService.createUser(dto);

    return plainToInstance(UserResponseDto, user);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Получение пользователя по ID',
    description: 'Возвращает данные пользователя по его UUID.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID пользователя (обязательный)',
    example: '123e4567-e89b-12d3-a456-426614174000',
    type: 'string',
    format: 'uuid',
    required: true,
  })
  @ApiResponse({
    status: 200,
    description: 'Пользователь найден',
    type: UserResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
    schema: {
      example: {
        statusCode: 404,
        message: 'Пользователь не найден',
        error: 'Not Found',
      },
    },
  })
  async findOne(@Param('id') id: IUser['id']): Promise<UserResponseDto> {
    const user = await this.usersService.findById(id);

    return plainToInstance(UserResponseDto, user);
  }

  @Get()
  @ApiOperation({
    summary: 'Получение всех пользователей',
    description: 'Возвращает список всех пользователей в системе.',
  })
  @ApiResponse({
    status: 200,
    description: 'Список пользователей',
    type: [UserResponseDto],
  })
  async findAll(): Promise<UserResponseDto[]> {
    const users = await this.usersService.findAll();

    return users.map((user) => plainToInstance(UserResponseDto, user));
  }

  @Patch(':id/role')
  @ApiOperation({
    summary: 'Обновление роли пользователя',
    description: 'Изменяет роль пользователя (ADMIN или USER).',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID пользователя',
    example: '123e4567-e89b-12d3-a456-426614174000',
    type: 'string',
    format: 'uuid',
    required: true,
  })
  @ApiBody({
    type: UpdateUserDto,
    description: 'Новая роль пользователя',
  })
  @ApiResponse({
    status: 200,
    description: 'Роль успешно обновлена',
    type: UserResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Неверная роль',
    schema: {
      example: {
        statusCode: 400,
        message: 'role must be one of the following values: ADMIN, USER',
        error: 'Bad Request',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
    schema: {
      example: {
        statusCode: 404,
        message: 'Пользователь не найден',
        error: 'Not Found',
      },
    },
  })
  async updateRole(
    @Param('id') id: IUser['id'],
    @Body() dto: UpdateUserDto,
  ): Promise<UserResponseDto> {
    const user = await this.usersService.updateRole(id, dto);

    return plainToInstance(UserResponseDto, user);
  }
}
