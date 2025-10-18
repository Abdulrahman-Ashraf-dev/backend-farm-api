import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DiseasesService } from './diseases.service';
import { DiseasesController } from './diseases.controller';
import { Disease } from './diseases.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Disease])],
  providers: [DiseasesService],
  controllers: [DiseasesController],
  exports: [TypeOrmModule],
})
export class DiseasesModule {}
