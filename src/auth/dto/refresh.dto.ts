import { IsString, IsNotEmpty } from 'class-validator';
import { IRefreshToken } from '../../common/types';

export class RefreshDto {
  @IsString()
  @IsNotEmpty({ message: 'Refresh token обязателен' })
  readonly refreshToken: IRefreshToken['refreshToken'];
}
