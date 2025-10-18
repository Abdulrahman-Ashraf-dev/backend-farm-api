import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RodentTrap } from './Rodent-traps.entity';
import { CreateRodentTrapDto } from './dto/create-rodent-traps.dto';
import { UpdateRodentTrapDto } from './dto/update-rodent-traps.dto';

@Injectable()
export class RodentTrapsService {
  constructor(
    @InjectRepository(RodentTrap) private repo: Repository<RodentTrap>,
  ) {}

  create(dto: CreateRodentTrapDto) {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException('Rodent trap not found');
    return entity;
  }

  async update(id: number, dto: UpdateRodentTrapDto) {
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
