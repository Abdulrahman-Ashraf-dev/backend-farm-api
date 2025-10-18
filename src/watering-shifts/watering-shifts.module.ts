import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WateringShiftsService } from './watering-shifts.service';
import { WateringShiftsController } from './watering-shifts.controller.ts';
import { WateringShift } from './watering-shift.entity';

@Module({
  imports: [TypeOrmModule.forFeature([WateringShift])],
  providers: [WateringShiftsService],
  controllers: [WateringShiftsController],
  exports: [TypeOrmModule],
})
export class WateringShiftsModule {}
