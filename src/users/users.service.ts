import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UserRole } from './enums/user-role.enum';
import { UpdateUserDto } from './dto/update-user.dto'

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>
  ) {}

  async createUser (dto: CreateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findOne({ where: { email: dto.email } })

    if (existingUser) {
      throw new ConflictException({ statusCode: 409, message: 'Пользователь с таким `email` уже существует' })
    }

    const user = this.userRepository.create({
      email: dto.email,
      passwordHash: await bcrypt.hash(dto.password, 10),
      role: UserRole.USER
    })

    return await this.userRepository.save(user);
  }

  async updateRole (id: string, dto: UpdateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findOne({ where: { id } })

    if (!existingUser) {
      throw new NotFoundException({ statusCode: 404, message: 'Пользователь не найден' })
    }

    existingUser.role = dto.role;

    return await this.userRepository.save(existingUser);
  }

  async findById (id: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } })

    if (!user) {
      throw new NotFoundException({ statusCode: 404, message: 'Пользователь не найден' })
    }

    return user
  }

  async findAll (): Promise<User[]> {
    const users = await this.userRepository.find()

    return users
  }
}