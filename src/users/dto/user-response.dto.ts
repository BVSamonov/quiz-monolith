import { Expose } from 'class-transformer';
import { UserRole } from '../enums/user-role.enum'

export class UserResponseDto {
  @Expose()
  readonly id: string;

  @Expose()
  readonly email: string;

  @Expose()
  readonly role: UserRole

  @Expose()
  readonly createdAt: Date
}
