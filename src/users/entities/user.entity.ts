import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { IUser } from '../../common/types';
import { UserRole } from '../../common/enums';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: IUser['id'];

  @Column({ unique: true })
  email: IUser['email'];

  @Exclude()
  @Column()
  passwordHash: IUser['passwordHash'];

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: IUser['role'];

  @Column({ nullable: true })
  refreshToken: IUser['refreshToken'];

  @CreateDateColumn()
  createdAt: IUser['createdAt'];

  @UpdateDateColumn()
  updatedAt: IUser['updatedAt'];
}
