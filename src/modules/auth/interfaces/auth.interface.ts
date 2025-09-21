import { UserRole } from '../../user/entities/user.entity';

export interface JwtPayload {
  sub: number;
  email: string;
  role: UserRole;
}

export interface AuthenticatedUser {
  userId: number;
  email: string;
  role: UserRole;
}

export interface RequestWithUser {
  user: AuthenticatedUser;
}

export interface UserData {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  password: string;
}
