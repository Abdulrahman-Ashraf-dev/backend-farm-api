import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WateringLogsService } from './watering-logs.service';
import { WateringLogsController } from './watering-logs.controller';
import { WateringLog } from './watering-log.entity';

@Module({
  imports: [TypeOrmModule.forFeature([WateringLog])],
  providers: [WateringLogsService],
  controllers: [WateringLogsController],
  exports: [TypeOrmModule],
})
export class WateringLogsModule {}
