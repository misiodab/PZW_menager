import { Injectable } from '@nestjs/common';

import { PrismaService } from '@/prisma/prisma.service';
import type { CreateMembershipDto } from '@/modules/memberships/dto/create-membership.dto';

@Injectable()
export class MembershipsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(filters: { userId?: string; clubId?: string; year?: number; status?: string }) {
    return await this.prisma.membership.findMany({
      where: {
        userId: filters.userId,
        clubId: filters.clubId,
        year: filters.year,
        status: filters.status,
      },
      orderBy: [{ year: 'desc' }, { createdAt: 'desc' }],
      include: {
        user: { select: { id: true, email: true } },
        club: { include: { district: true } },
      },
    });
  }

  async create(dto: CreateMembershipDto) {
    return await this.prisma.membership.create({
      data: {
        userId: dto.userId,
        clubId: dto.clubId,
        year: dto.year,
        status: dto.status,
      },
      include: {
        user: { select: { id: true, email: true } },
        club: { include: { district: true } },
      },
    });
  }
}

