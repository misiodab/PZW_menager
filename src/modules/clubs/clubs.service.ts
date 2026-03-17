import { Injectable } from '@nestjs/common';

import { PrismaService } from '@/prisma/prisma.service';
import type { CreateClubDto } from '@/modules/clubs/dto/create-club.dto';

@Injectable()
export class ClubsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(params: { districtId?: string }) {
    return await this.prisma.club.findMany({
      where: params.districtId ? { districtId: params.districtId } : undefined,
      orderBy: { name: 'asc' },
      include: { district: true },
    });
  }

  async create(dto: CreateClubDto) {
    return await this.prisma.club.create({
      data: {
        districtId: dto.districtId,
        code: dto.code,
        name: dto.name,
      },
      include: { district: true },
    });
  }
}

