import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InventoryLog } from './inventory-logs.entity';
import { InventoryLogsService } from './inventory-logs.service';
import { InventoryLogsController } from './inventory-log.controller';

@Module({
  imports: [TypeOrmModule.forFeature([InventoryLog])],
  providers: [InventoryLogsService],
  controllers: [InventoryLogsController],
  exports: [TypeOrmModule],
})
export class InventoryLogsModule {}
