// import { Module } from '@nestjs/common';
// import { FarmsService } from './farms.service';
// import { FarmsController } from './farms.controller';

// @Module({
//   providers: [FarmsService],
//   controllers: [FarmsController]
// })
//export class FarmsModule {}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Farm } from './farm.entity';
import { FarmsService } from './farm.service';
import { FarmsController } from './farm.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Farm])],
  providers: [FarmsService],
  controllers: [FarmsController],
  exports: [TypeOrmModule],
})
export class FarmsModule {}
