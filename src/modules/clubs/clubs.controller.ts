import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@prisma/client';

import { Roles } from '@/common/decorators/roles.decorator';
import { RolesGuard } from '@/common/guards/roles.guard';
import { CreateClubDto } from '@/modules/clubs/dto/create-club.dto';
import { ListClubsQuery } from '@/modules/clubs/dto/list-clubs.query';
import { ClubsService } from '@/modules/clubs/clubs.service';

@ApiTags('clubs')
@ApiBearerAuth('access-token')
@UseGuards(RolesGuard)
@Roles(RoleCode.SUPER_ADMIN)
@Controller('admin/clubs')
export class ClubsController {
  constructor(private readonly clubs: ClubsService) {}

  @Get()
  async list(@Query() query: ListClubsQuery) {
    return await this.clubs.list({ districtId: query.districtId });
  }

  @Post()
  async create(@Body() dto: CreateClubDto) {
    return await this.clubs.create(dto);
  }
}

