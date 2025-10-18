import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FungiLog } from './fungi-logs.entity';
import { CreateFungiLogDto } from './dto/create-fungi-log.dto';
import { UpdateFungiLogDto } from './dto/update-fungi-log.dto';

@Injectable()
export class FungiLogsService {
  constructor(@InjectRepository(FungiLog) private repo: Repository<FungiLog>) {}

  create(dto: CreateFungiLogDto) {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find({ relations: ['fungi'] });
  }

  async findOne(id: number) {
    const entity = await this.repo.findOne({
      where: { id },
      relations: ['fungi'],
    });
    if (!entity) throw new NotFoundException('Fungi log not found');
    return entity;
  }

  async update(id: number, dto: UpdateFungiLogDto) {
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
