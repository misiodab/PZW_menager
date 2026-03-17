import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@prisma/client';

import { Roles } from '@/common/decorators/roles.decorator';
import { RolesGuard } from '@/common/guards/roles.guard';
import { CreateMembershipDto } from '@/modules/memberships/dto/create-membership.dto';
import { ListMembershipsQuery } from '@/modules/memberships/dto/list-memberships.query';
import { MembershipsService } from '@/modules/memberships/memberships.service';

@ApiTags('memberships')
@ApiBearerAuth('access-token')
@UseGuards(RolesGuard)
@Roles(RoleCode.SUPER_ADMIN)
@Controller('admin/memberships')
export class MembershipsController {
  constructor(private readonly memberships: MembershipsService) {}

  @Get()
  async list(@Query() query: ListMembershipsQuery) {
    return await this.memberships.list({
      userId: query.userId,
      clubId: query.clubId,
      year: query.year,
      status: query.status,
    });
  }

  @Post()
  async create(@Body() dto: CreateMembershipDto) {
    return await this.memberships.create(dto);
  }
}

