import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RodentTrap } from './Rodent-traps.entity';
import { RodentTrapsService } from './rodent-traps.service';
import { RodentTrapsController } from './rodent-traps.controller';
@Module({
  imports: [TypeOrmModule.forFeature([RodentTrap])],
  providers: [RodentTrapsService],
  controllers: [RodentTrapsController],
  exports: [TypeOrmModule],
})
export class RodentTrapsModule {}
