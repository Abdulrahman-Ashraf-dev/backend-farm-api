import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RodentTrapLog } from './Rodent-traps-logs.entity';
import { CreateRodentTrapLogDto } from './dto/create-rodent-traps-logs.dto';
import { UpdateRodentTrapLogDto } from './dto/update-rodent-traps-logs.dto';

@Injectable()
export class RodentTrapsLogsService {
  constructor(
    @InjectRepository(RodentTrapLog) private repo: Repository<RodentTrapLog>,
  ) {}

  create(dto: CreateRodentTrapLogDto) {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find({ relations: ['trap'] });
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({
      where: { id },
      relations: ['trap'],
    });
    if (!entity) throw new NotFoundException('Rodent trap log not found');
    return entity;
  }

  async update(id: number, dto: UpdateRodentTrapLogDto) {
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
