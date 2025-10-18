import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FungicidesLog } from './fungicides-logs.entity';
import { FungicidesLogsService } from './fungicides-logs.service';
import { FungicidesLogsController } from './fungicides-logs.controller';

@Module({
  imports: [TypeOrmModule.forFeature([FungicidesLog])],
  controllers: [FungicidesLogsController],
  providers: [FungicidesLogsService],
  exports: [TypeOrmModule],
})
export class FungicidesLogsModule {}
