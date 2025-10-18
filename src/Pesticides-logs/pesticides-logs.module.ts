import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PesticidesLog } from './Pesticides-logs.entity';
import { PesticidesLogsService } from './pesticides-logs.service';
import { PesticidesLogsController } from './pesticides-logs.controller';
@Module({
  imports: [TypeOrmModule.forFeature([PesticidesLog])],
  providers: [PesticidesLogsService],
  controllers: [PesticidesLogsController],
  exports: [TypeOrmModule],
})
export class PesticidesLogsModule {}
