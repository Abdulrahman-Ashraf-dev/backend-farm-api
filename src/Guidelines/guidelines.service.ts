import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateGuidelineDto } from './dto/create-guideline.dto';
import { UpdateGuidelineDto } from './dto/update-guideline.dto';
import { Guideline } from './guidelines.entity';

@Injectable()
export class GuidelinesService {
  constructor(
    @InjectRepository(Guideline) private repo: Repository<Guideline>,
  ) {}

  create(dto: CreateGuidelineDto) {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException('Guideline not found');
    return entity;
  }

  async update(id: number, dto: UpdateGuidelineDto) {
    const entity = await this.findOne(id);

    if (dto.title !== undefined) entity.title = dto.title;
    if (dto.description !== undefined) entity.description = dto.description;
    if (dto.dueDate !== undefined) entity.dueDate = dto.dueDate;
    return this.repo.save(entity);
  }

  async remove(id: number) {
    const entity = await this.findOne(id);
    await this.repo.remove(entity);
    return { deleted: true };
  }
}
