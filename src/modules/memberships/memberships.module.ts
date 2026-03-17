import { Module } from '@nestjs/common';

import { MembershipsController } from '@/modules/memberships/memberships.controller';
import { MembershipsService } from '@/modules/memberships/memberships.service';

@Module({
  controllers: [MembershipsController],
  providers: [MembershipsService],
})
export class MembershipsModule {}

