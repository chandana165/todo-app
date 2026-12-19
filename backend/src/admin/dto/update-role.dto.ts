import { IsEnum } from 'class-validator';
import { UserRole } from '../../auth/entities/user.entity';

export class UpdateRoleDto {
  @IsEnum(UserRole)
  role: UserRole;
}
