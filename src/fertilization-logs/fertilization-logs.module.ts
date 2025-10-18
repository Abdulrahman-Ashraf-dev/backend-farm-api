import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FertilizationLog } from './fertilization-log.entity';
import { FertilizationLogsService } from './fertilization-logs.service';
import { FertilizationLogsController } from './fertilization-logs.controller';
@Module({
  imports: [TypeOrmModule.forFeature([FertilizationLog])],
  providers: [FertilizationLogsService],
  controllers: [FertilizationLogsController],
  exports: [TypeOrmModule],
})
export class FertilizationLogsModule {}
