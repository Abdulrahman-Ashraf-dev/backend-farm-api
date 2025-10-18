import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCapturedInsectDto } from './dto/create-captured-insect.dto';
import { UpdateCapturedInsectDto } from './dto/update-captured-insect.dto';
import { CapturedInsect } from './captured-insects.entity';

@Injectable()
export class CapturedInsectsService {
  constructor(
    @InjectRepository(CapturedInsect) private repo: Repository<CapturedInsect>,
  ) {}

  create(dto: CreateCapturedInsectDto) {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException('Captured insect not found');
    return entity;
  }

  async update(id: number, dto: UpdateCapturedInsectDto) {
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
