import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WateringShift } from './watering-shift.entity';
import { CreateWateringShiftDto } from './dto/create-watering-shift.dto';
import { UpdateWateringShiftDto } from './dto/update-watering-shift.dto';

@Injectable()
export class WateringShiftsService {
  constructor(
    @InjectRepository(WateringShift) private repo: Repository<WateringShift>,
  ) {}
  create(dto: CreateWateringShiftDto) {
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
    if (!entity) throw new NotFoundException('Watering shift not found');
    return entity;
  }
  async update(id: number, dto: UpdateWateringShiftDto) {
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
