import { Controller, Get, Post, Body, Param, Patch } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { IUser } from '../common/types';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async createUser(@Body() dto: CreateUserDto): Promise<UserResponseDto> {
    const user = await this.usersService.createUser(dto);

    return plainToInstance(UserResponseDto, user);
  }

  @Get(':id')
  async findOne(@Param('id') id: IUser['id']): Promise<UserResponseDto> {
    const user = await this.usersService.findById(id);

    return plainToInstance(UserResponseDto, user);
  }

  @Get()
  async findAll(): Promise<UserResponseDto[]> {
    const users = await this.usersService.findAll();

    return users.map((user) => plainToInstance(UserResponseDto, user));
  }

  @Patch(':id/role')
  async updateRole(@Param('id') id: IUser['id'], @Body() dto: UpdateUserDto) {
    const user = await this.usersService.updateRole(id, dto);

    return plainToInstance(UserResponseDto, user);
  }
}
