import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Guideline } from './guidelines.entity';
import { GuidelinesService } from './guidelines.service';
import { GuidelinesController } from './guidelines.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Guideline])],
  providers: [GuidelinesService],
  controllers: [GuidelinesController],
  exports: [TypeOrmModule],
})
export class GuidelinesModule {}
