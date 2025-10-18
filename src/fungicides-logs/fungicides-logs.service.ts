import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FungicidesLog } from './fungicides-logs.entity';
import { CreateFungicidesLogDto } from './dto/create-fungicides-log.dto';
import { UpdateFungicidesLogDto } from './dto/update-fungicides-log.dto';

@Injectable()
export class FungicidesLogsService {
  constructor(
    @InjectRepository(FungicidesLog) private repo: Repository<FungicidesLog>,
  ) {}

  create(dto: CreateFungicidesLogDto) {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find({ relations: ['fungi'] });
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({
      where: { id },
      relations: ['fungi'],
    });
    if (!entity) throw new NotFoundException('Fungicides log not found');
    return entity;
  }

  async update(id: number, dto: UpdateFungicidesLogDto) {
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
