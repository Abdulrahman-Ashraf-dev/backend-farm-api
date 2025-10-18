import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere, Like } from 'typeorm';
import { Pest } from './pest.entity';
import { CreatePestDto } from './dto/create-pest.dto';
import { UpdatePestDto } from './dto/update-pest.dto';

@Injectable()
export class PestsService {
  constructor(@InjectRepository(Pest) private repo: Repository<Pest>) {}

  create(dto: CreatePestDto) {
    return this.repo.save(this.repo.create(dto));
  }

  async findAll(page = 1, limit = 25, q?: string) {
    const where: FindOptionsWhere<Pest>[] = q
      ? [
          { code: Like(`%${q}%`) },
          { name: Like(`%${q}%`) },
          { infectedCrop: Like(`%${q}%`) },
        ]
      : [];
    const [items, total] = await this.repo.findAndCount({
      where: where.length ? where : undefined,
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
      relations: ['seasons'],
    });
    return { items, total, page, limit };
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({
      where: { id },
      relations: ['seasons'],
    });
    if (!entity) throw new NotFoundException('Pest not found');
    return entity;
  }

  async update(id: number, dto: UpdatePestDto) {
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
