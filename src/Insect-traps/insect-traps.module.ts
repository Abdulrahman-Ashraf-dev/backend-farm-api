import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InsectTrap } from './Insect-traps.entity';
import { InsectTrapsService } from './insect-traps.service';
import { InsectTrapsController } from './insect-traps.controller';

@Module({
  imports: [TypeOrmModule.forFeature([InsectTrap])],
  providers: [InsectTrapsService],
  controllers: [InsectTrapsController],
  exports: [TypeOrmModule],
})
export class InsectTrapsModule {}
