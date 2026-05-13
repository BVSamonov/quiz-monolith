import { Expose } from 'class-transformer';
import { IUser } from '../../common/types';

export class UserResponseDto {
  @Expose()
  readonly id: IUser['id'];

  @Expose()
  readonly email: IUser['email'];

  @Expose()
  readonly role: IUser['role'];

  @Expose()
  readonly createdAt: IUser['createdAt'];
}
