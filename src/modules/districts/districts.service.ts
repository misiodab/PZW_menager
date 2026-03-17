import { Injectable } from '@nestjs/common';

import { PrismaService } from '@/prisma/prisma.service';
import type { CreateDistrictDto } from '@/modules/districts/dto/create-district.dto';

@Injectable()
export class DistrictsService {
  constructor(private readonly prisma: PrismaService) {}

  async list() {
    return await this.prisma.district.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async create(dto: CreateDistrictDto) {
    return await this.prisma.district.create({
      data: {
        code: dto.code,
        name: dto.name,
      },
    });
  }
}

