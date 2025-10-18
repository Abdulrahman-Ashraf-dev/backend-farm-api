import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Fungi } from './fungi.entity';
import { FungiService } from './fungi.service';
import { FungiController } from './fungi.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Fungi])],
  controllers: [FungiController],
  providers: [FungiService],
  exports: [TypeOrmModule],
})
export class FungiModule {}
