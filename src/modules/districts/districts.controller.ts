import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@prisma/client';

import { Roles } from '@/common/decorators/roles.decorator';
import { RolesGuard } from '@/common/guards/roles.guard';
import { CreateDistrictDto } from '@/modules/districts/dto/create-district.dto';
import { DistrictsService } from '@/modules/districts/districts.service';

@ApiTags('districts')
@ApiBearerAuth('access-token')
@UseGuards(RolesGuard)
@Roles(RoleCode.SUPER_ADMIN)
@Controller('admin/districts')
export class DistrictsController {
  constructor(private readonly districts: DistrictsService) {}

  @Get()
  async list() {
    return await this.districts.list();
  }

  @Post()
  async create(@Body() dto: CreateDistrictDto) {
    return await this.districts.create(dto);
  }
}

