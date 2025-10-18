import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WateringProgramsService } from './watering-programs.service';
import { WateringProgramsController } from './watering-programs.controller';
import { WateringProgram } from './watering-program.entity';

@Module({
  imports: [TypeOrmModule.forFeature([WateringProgram])],
  providers: [WateringProgramsService],
  controllers: [WateringProgramsController],
  exports: [TypeOrmModule],
})
export class WateringProgramsModule {}
