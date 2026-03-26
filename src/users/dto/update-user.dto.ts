import { IsEnum } from 'class-validator';
import { UserRole } from '../enums/user-role.enum'

export class UpdateUserDto {
  @IsEnum(UserRole)
  readonly role: UserRole
}