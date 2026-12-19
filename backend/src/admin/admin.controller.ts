import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { User, UserRole } from '../auth/entities/user.entity';
import { UpdateRoleDto } from './dto/update-role.dto';

@ApiTags('Admin')
@ApiBearerAuth()
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminController {
  constructor(@InjectRepository(User) private readonly users: Repository<User>) {}

  @Get('users')
  @ApiOperation({ summary: 'List users (ADMIN only)' })
  async listUsers() {
    const users = await this.users.find({ select: { id: true, name: true, email: true, role: true, createdAt: true } });
    return users;
  }

  @Patch('users/:id/role')
  @ApiOperation({ summary: 'Change a user role (ADMIN only)' })
  async updateRole(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateRoleDto,
  ) {
    const user = await this.users.findOneBy({ id });
    if (!user) {
      const { NotFoundException } = await import('@nestjs/common');
      throw new NotFoundException('User not found');
    }
    user.role = dto.role;
    const saved = await this.users.save(user);
    return { id: saved.id, name: saved.name, email: saved.email, role: saved.role };
  }
}
