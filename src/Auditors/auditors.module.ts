import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Auditor } from './Auditors.entity';
import { AuditorsService } from './auditors.service';
import { AuditorsController } from './auditors.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Auditor])],
  providers: [AuditorsService],
  controllers: [AuditorsController],
  exports: [TypeOrmModule],
})
export class AuditorsModule {}
