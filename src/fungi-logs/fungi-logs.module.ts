import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FungiLog } from './fungi-logs.entity';
import { FungiLogsService } from './fungi-logs.service';
import { FungiLogsController } from './fungi-logs.controller';

@Module({
  imports: [TypeOrmModule.forFeature([FungiLog])],
  controllers: [FungiLogsController],
  providers: [FungiLogsService],
  exports: [TypeOrmModule],
})
export class FungiLogsModule {}
