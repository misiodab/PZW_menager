import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { RoleCode } from '@prisma/client';
import * as argon2 from 'argon2';

import { PrismaService } from '@/prisma/prisma.service';
import { RolesService } from '@/modules/roles/roles.service';
import type { CreateUserDto, CreateUserProfileDto } from '@/modules/users/dto/create-user.dto';
import type { UpdateUserDto } from '@/modules/users/dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly roles: RolesService,
  ) {}

  async me(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { profile: true, roles: { include: { role: true } } },
    });
    if (!user) throw new NotFoundException('User not found');
    return this.toUserView(user);
  }

  async list() {
    const users = await this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      include: { profile: true, roles: { include: { role: true } } },
    });
    return users.map((u) => this.toUserView(u));
  }

  async getById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { profile: true, roles: { include: { role: true } } },
    });
    if (!user) throw new NotFoundException('User not found');
    return this.toUserView(user);
  }

  async create(dto: CreateUserDto) {
    const exists = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (exists) throw new ConflictException('Email already in use');

    const roleCodes = dto.roles && dto.roles.length > 0 ? dto.roles : [RoleCode.ANGLER];
    const roleIds = await this.roles.getRoleIdsByCodes(roleCodes);

    const passwordHash = await argon2.hash(dto.password);

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        passwordHash,
        profile: { create: this.profileData(dto.profile) },
        roles: { create: roleIds.map((roleId) => ({ roleId })) },
      },
      include: { profile: true, roles: { include: { role: true } } },
    });
    return this.toUserView(user);
  }

  async update(id: string, dto: UpdateUserDto) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');

    if (dto.email && dto.email !== user.email) {
      const exists = await this.prisma.user.findUnique({ where: { email: dto.email } });
      if (exists) throw new ConflictException('Email already in use');
    }

    const passwordHash = dto.password ? await argon2.hash(dto.password) : undefined;

    const updated = await this.prisma.user.update({
      where: { id },
      data: {
        email: dto.email,
        isActive: dto.isActive,
        passwordHash,
        profile: dto.profile
          ? {
              upsert: {
                update: this.profileData(dto.profile),
                create: this.profileData(dto.profile),
              },
            }
          : undefined,
      },
      include: { profile: true, roles: { include: { role: true } } },
    });

    if (dto.roles) {
      const roleIds = await this.roles.getRoleIdsByCodes(dto.roles);
      await this.prisma.userRole.deleteMany({ where: { userId: id } });
      await this.prisma.userRole.createMany({
        data: roleIds.map((roleId) => ({ userId: id, roleId })),
      });
    }

    const refreshed = await this.prisma.user.findUnique({
      where: { id },
      include: { profile: true, roles: { include: { role: true } } },
    });
    if (!refreshed) throw new NotFoundException('User not found');
    return this.toUserView(refreshed);
  }

  async remove(id: string) {
    await this.prisma.user.delete({ where: { id } });
    return { deleted: true };
  }

  private profileData(profile?: CreateUserProfileDto) {
    return {
      firstName: profile?.firstName,
      lastName: profile?.lastName,
      phone: profile?.phone,
    };
  }

  private toUserView(user: any) {
    return {
      id: user.id,
      email: user.email,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      profile: user.profile
        ? {
            firstName: user.profile.firstName,
            lastName: user.profile.lastName,
            phone: user.profile.phone,
          }
        : null,
      roles: user.roles?.map((ur: any) => ur.role.code) ?? [],
    };
  }
}

