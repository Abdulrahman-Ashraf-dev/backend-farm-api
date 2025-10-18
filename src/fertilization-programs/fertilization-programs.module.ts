import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FertilizationProgram } from './fertilization-program.entity';
import { FertilizationProgramsService } from './fertilization-programs.service';
import { FertilizationProgramsController } from './fertilization-programs.controller';

@Module({
  imports: [TypeOrmModule.forFeature([FertilizationProgram])],
  providers: [FertilizationProgramsService],
  controllers: [FertilizationProgramsController],
  exports: [TypeOrmModule],
})
export class FertilizationProgramsModule {}
