import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere, Like } from 'typeorm';
import { Auditor } from './Auditors.entity';
import { CreateAuditorDto } from './dto/create-auditor.dto';
import { UpdateAuditorDto } from './dto/update-auditor.dto';

type Paginated<T> = { items: T[]; total: number; page: number; limit: number };

@Injectable()
export class AuditorsService {
  constructor(@InjectRepository(Auditor) private repo: Repository<Auditor>) {}

  create(dto: CreateAuditorDto) {
    return this.repo.save(this.repo.create(dto));
  }

  async findAll(page = 1, limit = 25, q?: string): Promise<Paginated<Auditor>> {
    const where: FindOptionsWhere<Auditor>[] = q
      ? [{ code: Like(`%${q}%`) }, { name: Like(`%${q}%`) }]
      : [];
    const [items, total]: [Auditor[], number] = await this.repo.findAndCount({
      where: where.length ? where : undefined,
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
    });
    return { items, total, page, limit };
  }

  async findOne(id: number): Promise<Auditor> {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException('Auditor not found');
    return entity;
  }

  async update(id: number, dto: UpdateAuditorDto): Promise<Auditor> {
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
