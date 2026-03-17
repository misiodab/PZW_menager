import { Module } from '@nestjs/common';

import { DistrictsController } from '@/modules/districts/districts.controller';
import { DistrictsService } from '@/modules/districts/districts.service';

@Module({
  controllers: [DistrictsController],
  providers: [DistrictsService],
})
export class DistrictsModule {}

