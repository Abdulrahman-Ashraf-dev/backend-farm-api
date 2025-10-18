import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PesticidesLog } from './Pesticides-logs.entity';
import { CreatePesticideLogDto } from './dto/create-pesticides-log.dto';
import { UpdatePesticideLogDto } from './dto/update-pesticides-log.dto';

@Injectable()
export class PesticidesLogsService {
  constructor(
    @InjectRepository(PesticidesLog) private repo: Repository<PesticidesLog>,
  ) {}

  create(dto: CreatePesticideLogDto) {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException('Pesticide log not found');
    return entity;
  }

  async update(id: number, dto: UpdatePesticideLogDto) {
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
