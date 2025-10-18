import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FertilizationLog } from './fertilization-log.entity';
import { CreateFertilizationLogDto } from './dto/create-fertilization-log.dto';
import { UpdateFertilizationLogDto } from './dto/update-fertilization-log.dto';

@Injectable()
export class FertilizationLogsService {
  constructor(
    @InjectRepository(FertilizationLog)
    private repo: Repository<FertilizationLog>,
  ) {}

  create(dto: CreateFertilizationLogDto) {
    return this.repo.save(this.repo.create(dto));
  }

  async findAll(page = 1, limit = 25) {
    const [items, total] = await this.repo.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
      relations: ['program', 'sector'],
    });
    return { items, total, page, limit };
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({
      where: { id },
      relations: ['program', 'sector'],
    });
    if (!entity) throw new NotFoundException('Fertilization log not found');
    return entity;
  }

  async update(id: number, dto: UpdateFertilizationLogDto) {
    const entity = await this.findOne(id);
    Object.assign(entity, dto);
    return this.repo.save(entity);
  }

  async remove(id: number) {
    const entity = await this.findOne(id);
    await this.repo.remove(entity);
    return { deleted: true };
  }
}
