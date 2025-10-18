import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PestLog } from './pest-log.entity';
import { PestLogsService } from './pest-logs.service';
import { PestLogsController } from './pest-logs.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PestLog])],
  providers: [PestLogsService],
  controllers: [PestLogsController],
  exports: [TypeOrmModule],
})
export class PestLogsModule {}
