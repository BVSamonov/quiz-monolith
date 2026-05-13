import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UserRole } from '../common/enums';
import { IUser } from '../common/types';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async createUser(dto: CreateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findOne({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException({
        statusCode: 409,
        message: 'Пользователь с таким `email` уже существует',
      });
    }

    const user = this.userRepository.create({
      email: dto.email,
      passwordHash: await bcrypt.hash(dto.password, 10),
      role: UserRole.USER,
    });

    return await this.userRepository.save(user);
  }

  async updateRole(id: IUser['id'], dto: UpdateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findOne({ where: { id } });

    if (!existingUser) {
      throw new NotFoundException({
        statusCode: 404,
        message: 'Пользователь не найден',
      });
    }

    existingUser.role = dto.role;

    return await this.userRepository.save(existingUser);
  }

  async findById(id: IUser['id']): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException({
        statusCode: 404,
        message: 'Пользователь не найден',
      });
    }

    return user;
  }

  async findAll(): Promise<User[]> {
    const users = await this.userRepository.find();

    return users;
  }

  async findByEmail(email: IUser['email']): Promise<User | null> {
    return await this.userRepository.findOne({ where: { email } });
  }

  async saveRefreshToken(
    userId: IUser['id'],
    refreshToken: IUser['refreshToken'],
  ): Promise<void> {
    await this.userRepository.update(userId, { refreshToken });
  }

  async removeRefreshToken(userId: IUser['id']): Promise<void> {
    await this.userRepository.update(userId, { refreshToken: undefined });
  }

  async isRefreshTokenValid(
    userId: IUser['id'],
    refreshToken: IUser['refreshToken'],
  ): Promise<boolean> {
    const user = await this.userRepository.findOne({ where: { id: userId } });

    return user?.refreshToken === refreshToken;
  }
}
