import { Body, Controller, Get, Param, Patch, Post, Delete, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@prisma/client';

import { CurrentUser, type RequestUser } from '@/common/decorators/current-user.decorator';
import { Roles } from '@/common/decorators/roles.decorator';
import { RolesGuard } from '@/common/guards/roles.guard';
import { CreateUserDto } from '@/modules/users/dto/create-user.dto';
import { UpdateUserDto } from '@/modules/users/dto/update-user.dto';
import { UsersService } from '@/modules/users/users.service';

@ApiTags('users')
@ApiBearerAuth('access-token')
@Controller()
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get('users/me')
  async me(@CurrentUser() user?: RequestUser) {
    return await this.users.me(user!.userId);
  }

  @UseGuards(RolesGuard)
  @Roles(RoleCode.SUPER_ADMIN, RoleCode.DISTRICT_ADMIN, RoleCode.OFFICE_OPERATOR)
  @Get('admin/users')
  async list() {
    return await this.users.list();
  }

  @UseGuards(RolesGuard)
  @Roles(RoleCode.SUPER_ADMIN)
  @Get('admin/users/:id')
  async getById(@Param('id') id: string) {
    return await this.users.getById(id);
  }

  @UseGuards(RolesGuard)
  @Roles(RoleCode.SUPER_ADMIN)
  @Post('admin/users')
  async create(@Body() dto: CreateUserDto) {
    return await this.users.create(dto);
  }

  @UseGuards(RolesGuard)
  @Roles(RoleCode.SUPER_ADMIN)
  @Patch('admin/users/:id')
  async update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return await this.users.update(id, dto);
  }

  @UseGuards(RolesGuard)
  @Roles(RoleCode.SUPER_ADMIN)
  @Delete('admin/users/:id')
  async remove(@Param('id') id: string) {
    return await this.users.remove(id);
  }
}

