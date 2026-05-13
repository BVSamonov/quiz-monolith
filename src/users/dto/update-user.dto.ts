import { IsEnum } from 'class-validator';
import { UserRole } from '../../common/enums';

export class UpdateUserDto {
  @IsEnum(UserRole)
  readonly role: UserRole;
}
