import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere, Like } from 'typeorm';
import { FertilizationProgram } from './fertilization-program.entity';
import { CreateFertilizationProgramDto } from './dto/create-fertilization-program.dto';
import { UpdateFertilizationProgramDto } from './dto/update-fertilization-program.dto';

@Injectable()
export class FertilizationProgramsService {
  constructor(
    @InjectRepository(FertilizationProgram)
    private repo: Repository<FertilizationProgram>,
  ) {}

  create(dto: CreateFertilizationProgramDto) {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  async findAll(page = 1, limit = 25, q?: string) {
    const where: FindOptionsWhere<FertilizationProgram>[] = q
      ? [
          { name: Like(`%${q}%`) },
          { fertilizer: Like(`%${q}%`) },
          { crop: Like(`%${q}%`) },
        ]
      : [];
    const [items, total] = await this.repo.findAndCount({
      where: where.length ? where : undefined,
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
      relations: ['shifts', 'logs'],
    });
    return { items, total, page, limit };
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({
      where: { id },
      relations: ['shifts', 'logs'],
    });
    if (!entity) throw new NotFoundException('Fertilization program not found');
    return entity;
  }

  async update(id: number, dto: UpdateFertilizationProgramDto) {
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
