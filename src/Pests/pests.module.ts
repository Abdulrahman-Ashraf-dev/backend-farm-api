import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PestsService } from './pests.service';
import { PestsController } from './pests.controller';
import { Pest } from './pest.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Pest])],
  providers: [PestsService],
  controllers: [PestsController],
  exports: [TypeOrmModule],
})
export class PestsModule {}
