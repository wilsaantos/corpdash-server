import { UserRole } from '../entities/user.entity';

export class CreateUserDto {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  position: string;
  salary: number;
  hiredAt: Date;
  profilePictureUrl?: string;
}
