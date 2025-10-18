import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Farm } from './farm.entity';
import { CreateFarmDto } from './dto/create-farm.dto';
import { UpdateFarmDto } from './dto/update-farm.dto';

@Injectable()
export class FarmsService {
  constructor(@InjectRepository(Farm) private repo: Repository<Farm>) {}

  create(dto: CreateFarmDto) {
    const farm = this.repo.create(dto);
    return this.repo.save(farm);
  }

  findAll() {
    return this.repo.find({ relations: ['sectors'] });
  }

  async findOne(id: number) {
    const farm = await this.repo.findOne({
      where: { id },
      relations: ['sectors'],
    });
    if (!farm) throw new NotFoundException('Farm not found');
    return farm;
  }

  async update(id: number, dto: UpdateFarmDto) {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.repo.delete(id);
    return { deleted: true };
  }
}
