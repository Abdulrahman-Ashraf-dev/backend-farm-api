import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InsectTrapLog } from './Insect-traps-logs.entity';
import { InsectTrapsLogsService } from './insect-traps-logs.service';
import { InsectTrapsLogsController } from './insect-traps-logs.controller';

@Module({
  imports: [TypeOrmModule.forFeature([InsectTrapLog])],
  providers: [InsectTrapsLogsService],
  controllers: [InsectTrapsLogsController],
  exports: [TypeOrmModule],
})
export class InsectTrapsLogsModule {}
