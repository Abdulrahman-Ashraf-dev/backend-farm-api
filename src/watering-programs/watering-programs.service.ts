import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WateringProgram } from './watering-program.entity';
import { CreateWateringProgramDto } from './dto/create-watering-program.dto';
import { UpdateWateringProgramDto } from './dto/update-watering-program.dto';

@Injectable()
export class WateringProgramsService {
  constructor(
    @InjectRepository(WateringProgram)
    private repo: Repository<WateringProgram>,
  ) {}

  create(dto: CreateWateringProgramDto) {
    return this.repo.save(this.repo.create(dto));
  }

  async findAll(page = 1, limit = 25) {
    const [items, total] = await this.repo.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
      relations: ['block'],
    });
    return { items, total, page, limit };
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({
      where: { id },
      relations: ['block'],
    });
    if (!entity) throw new NotFoundException('Watering program not found');
    return entity;
  }

  async update(id: number, dto: UpdateWateringProgramDto) {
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
