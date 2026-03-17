import { Injectable } from '@nestjs/common';
import type { RoleCode } from '@prisma/client';

import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class RolesService {
  constructor(private readonly prisma: PrismaService) {}

  async getRoleIdsByCodes(codes: RoleCode[]): Promise<string[]> {
    const roles = await this.prisma.role.findMany({
      where: { code: { in: codes } },
      select: { id: true },
    });
    return roles.map((r) => r.id);
  }
}

