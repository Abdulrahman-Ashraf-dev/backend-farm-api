import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CapturedInsectsService } from './captured-insects.service';
import { CapturedInsectsController } from './captured-insects.controller';
import { CapturedInsect } from './captured-insects.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CapturedInsect])],
  providers: [CapturedInsectsService],
  controllers: [CapturedInsectsController],
  exports: [TypeOrmModule],
})
export class CapturedInsectsModule {}
