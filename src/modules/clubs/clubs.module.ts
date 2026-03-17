import { Module } from '@nestjs/common';

import { ClubsController } from '@/modules/clubs/clubs.controller';
import { ClubsService } from '@/modules/clubs/clubs.service';

@Module({
  controllers: [ClubsController],
  providers: [ClubsService],
})
export class ClubsModule {}

