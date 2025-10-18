import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WateringLog } from './watering-log.entity';
import { CreateWateringLogDto } from './dto/create-watering-log.dto';
import { UpdateWateringLogDto } from './dto/update-watering-log.dto';

@Injectable()
export class WateringLogsService {
  constructor(
    @InjectRepository(WateringLog) private repo: Repository<WateringLog>,
  ) {}

  create(dto: CreateWateringLogDto) {
    return this.repo.save(this.repo.create(dto));
  }

  async findAll(page = 1, limit = 25) {
    const [items, total] = await this.repo.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
      relations: ['program'],
    });
    return { items, total, page, limit };
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({
      where: { id },
      relations: ['program'],
    });
    if (!entity) throw new NotFoundException('Watering log not found');
    return entity;
  }

  async update(id: number, dto: UpdateWateringLogDto) {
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
