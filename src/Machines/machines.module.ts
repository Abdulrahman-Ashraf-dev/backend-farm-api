import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Machine } from './Machines.entity';
import { MachinesService } from './machines.service';
import { MachinesController } from './machines.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Machine])],
  providers: [MachinesService],
  controllers: [MachinesController],
  exports: [TypeOrmModule],
})
export class MachinesModule {}
