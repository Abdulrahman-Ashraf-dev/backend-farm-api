import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Disease } from './diseases.entity';

@Injectable()
export class DiseasesService {
  constructor(@InjectRepository(Disease) private repo: Repository<Disease>) {}

  findAll(): Promise<Disease[]> {
    return this.repo.find();
  }

  async findOne(id: number): Promise<Disease> {
    const item = await this.repo.findOne({ where: { id } });
    if (!item) throw new NotFoundException(`Disease ${id} not found`);
    return item;
  }

  create(data: Partial<Disease>) {
    const item = this.repo.create(data);
    return this.repo.save(item);
  }

  async update(id: number, data: Partial<Disease>) {
    const item = await this.findOne(id);
    Object.assign(item, data);
    return this.repo.save(item);
  }

  async remove(id: number) {
    const item = await this.findOne(id);
    return this.repo.remove(item);
  }
}
