import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Fungi } from './fungi.entity';
import { CreateFungiDto } from './dto/create-fungi.dto';
import { UpdateFungiDto } from './dto/update-fungi.dto';

@Injectable()
export class FungiService {
  constructor(@InjectRepository(Fungi) private repo: Repository<Fungi>) {}

  create(dto: CreateFungiDto) {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find({ relations: ['logs', 'fungicidesLogs'] });
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({
      where: { id },
      relations: ['logs', 'fungicidesLogs'],
    });
    if (!entity) throw new NotFoundException('Fungi not found');
    return entity;
  }

  async update(id: number, dto: UpdateFungiDto) {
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
