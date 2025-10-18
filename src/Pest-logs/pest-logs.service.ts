import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PestLog } from './pest-log.entity';

@Injectable()
export class PestLogsService {
  constructor(
    @InjectRepository(PestLog)
    private repo: Repository<PestLog>,
  ) {}

  findAll(): Promise<PestLog[]> {
    return this.repo.find({ relations: ['pest'] });
  }

  async findOne(id: number): Promise<PestLog> {
    const item = await this.repo.findOne({
      where: { id },
      relations: ['pest'],
    });
    if (!item) throw new NotFoundException(`PestLog ${id} not found`);
    return item;
  }

  create(data: Partial<PestLog>) {
    const item = this.repo.create(data);
    return this.repo.save(item);
  }

  async update(id: number, data: Partial<PestLog>) {
    const item = await this.findOne(id);
    Object.assign(item, data);
    return this.repo.save(item);
  }

  async remove(id: number) {
    const item = await this.findOne(id);
    return this.repo.remove(item);
  }
}
