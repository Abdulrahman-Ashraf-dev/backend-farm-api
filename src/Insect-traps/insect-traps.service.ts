import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InsectTrap } from './Insect-traps.entity';
import { CreateInsectTrapDto } from './dto/create-insect-traps.dto';
import { UpdateInsectTrapDto } from './dto/update-insect-traps.dto';

@Injectable()
export class InsectTrapsService {
  constructor(
    @InjectRepository(InsectTrap) private repo: Repository<InsectTrap>,
  ) {}

  create(dto: CreateInsectTrapDto) {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find({ relations: ['crop'] });
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({
      where: { id },
      relations: ['crop'],
    });
    if (!entity) throw new NotFoundException('Insect trap not found');
    return entity;
  }

  async update(id: number, dto: UpdateInsectTrapDto) {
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
