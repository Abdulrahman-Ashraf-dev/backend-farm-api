import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Machine } from './Machines.entity';
import { CreateMachineDto } from './dto/create-machines.dto';
import { UpdateMachineDto } from './dto/update-machines.dto';

@Injectable()
export class MachinesService {
  constructor(@InjectRepository(Machine) private repo: Repository<Machine>) {}

  create(dto: CreateMachineDto) {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException('Machine not found');
    return entity;
  }

  async update(id: number, dto: UpdateMachineDto) {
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
