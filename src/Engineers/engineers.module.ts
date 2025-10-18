import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Engineer } from './Engineers.entity';
import { EngineersService } from './engineers.service';
import { EngineersController } from './engineers.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Engineer])],
  providers: [EngineersService],
  controllers: [EngineersController],
  exports: [TypeOrmModule],
})
export class EngineersModule {}
