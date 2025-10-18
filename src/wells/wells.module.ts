import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WellsService } from './wells.service';
import { WellsController } from './wells.controller';
import { Well } from './wells.entity';
@Module({
  imports: [TypeOrmModule.forFeature([Well])],
  providers: [WellsService],
  controllers: [WellsController],
  exports: [TypeOrmModule],
})
export class WellsModule {}
