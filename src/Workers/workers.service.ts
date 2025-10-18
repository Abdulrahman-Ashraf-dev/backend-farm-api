import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere, Like } from 'typeorm';
import { Worker } from './Workers.entity';
import { CreateWorkerDto } from './dto/create-worker.dto';
import { UpdateWorkerDto } from './dto/update-worker.dto';

type Paginated<T> = { items: T[]; total: number; page: number; limit: number };

@Injectable()
export class WorkersService {
  constructor(@InjectRepository(Worker) private repo: Repository<Worker>) {}

  create(dto: CreateWorkerDto) {
    return this.repo.save(this.repo.create(dto));
  }

  async findAll(page = 1, limit = 25, q?: string): Promise<Paginated<Worker>> {
    const where: FindOptionsWhere<Worker>[] = q
      ? [{ code: Like(`%${q}%`) }, { name: Like(`%${q}%`) }]
      : [];
    const [items, total]: [Worker[], number] = await this.repo.findAndCount({
      where: where.length ? where : undefined,
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
    });
    return { items, total, page, limit };
  }

  async findOne(id: number): Promise<Worker> {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException('Worker not found');
    return entity;
  }

  async update(id: number, dto: UpdateWorkerDto): Promise<Worker> {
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
