import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FertilizationShift } from './fertilization-shift.entity';
import { FertilizationShiftsService } from './fertilization-shifts.service';
import { FertilizationShiftsController } from './fertilization-shifts.controller';
@Module({
  imports: [TypeOrmModule.forFeature([FertilizationShift])],
  providers: [FertilizationShiftsService],
  controllers: [FertilizationShiftsController],
  exports: [TypeOrmModule],
})
export class FertilizationShiftsModule {}
