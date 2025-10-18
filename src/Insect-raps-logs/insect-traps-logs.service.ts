import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InsectTrapLog } from './Insect-traps-logs.entity';

import { CreateInsectTrapLogDto } from './dto/create-insect-traps-logs.dto';
import { UpdateInsectTrapLogDto } from './dto/update-insect-traps-logs.dto';

@Injectable()
export class InsectTrapsLogsService {
  constructor(
    @InjectRepository(InsectTrapLog) private repo: Repository<InsectTrapLog>,
  ) {}

  async create(dto: CreateInsectTrapLogDto): Promise<InsectTrapLog> {
    const entity = new InsectTrapLog();
    // لو الـ Entity عندك فيه relation اسمها trap
    // وخالي من trapId كحقل مستقل:
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    (entity as any).trap = { id: dto.trapId }; // بناء العلاقة عن طريق المفتاح
    entity.capturedInsects = dto.capturedInsects;
    entity.logDate = dto.logDate;

    return this.repo.save(entity);
  }

  findAll(): Promise<InsectTrapLog[]> {
    return this.repo.find({ relations: ['trap'] });
  }

  async findOne(id: number): Promise<InsectTrapLog> {
    const entity = await this.repo.findOne({
      where: { id },
      relations: ['trap'],
    });
    if (!entity) throw new NotFoundException('Insect trap log not found');
    return entity;
  }

  async update(
    id: number,
    dto: UpdateInsectTrapLogDto,
  ): Promise<InsectTrapLog> {
    const entity = await this.findOne(id);

    if (dto.trapId != null) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      (entity as any).trap = { id: dto.trapId };
    }
    if (dto.capturedInsects != null)
      entity.capturedInsects = dto.capturedInsects;
    if (dto.logDate != null) entity.logDate = dto.logDate;

    return this.repo.save(entity);
  }

  async remove(id: number) {
    const entity = await this.findOne(id);
    await this.repo.remove(entity);
    return { deleted: true };
  }
}
