import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FertilizationShift } from './fertilization-shift.entity';
import { CreateFertilizationShiftDto } from './dto/create-fertilization-shift.dto';
import { UpdateFertilizationShiftDto } from './dto/update-fertilization-shift.dto';

@Injectable()
export class FertilizationShiftsService {
  constructor(
    @InjectRepository(FertilizationShift)
    private repo: Repository<FertilizationShift>,
  ) {}

  create(dto: CreateFertilizationShiftDto) {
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
    if (!entity) throw new NotFoundException('Fertilization shift not found');
    return entity;
  }

  async update(id: number, dto: UpdateFertilizationShiftDto) {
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
