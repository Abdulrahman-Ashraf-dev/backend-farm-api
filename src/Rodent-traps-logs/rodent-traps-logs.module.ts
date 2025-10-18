import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RodentTrapLog } from './Rodent-traps-logs.entity';
import { RodentTrapsLogsService } from './rodent-traps-logs.service';
import { RodentTrapsLogsController } from './rodent-traps-logs.controller';

@Module({
  imports: [TypeOrmModule.forFeature([RodentTrapLog])],
  providers: [RodentTrapsLogsService],
  controllers: [RodentTrapsLogsController],
  exports: [TypeOrmModule],
})
export class RodentTrapsLogsModule {}
