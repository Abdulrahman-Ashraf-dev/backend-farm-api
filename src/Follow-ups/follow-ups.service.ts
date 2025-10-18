import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FollowUp } from './Follow-ups.entity';
import { CreateFollowUpDto } from './dto/create-follow-up.dto';
import { UpdateFollowUpDto } from './dto/update-follow-up.dto';

type Paginated<T> = { items: T[]; total: number; page: number; limit: number };

@Injectable()
export class FollowUpsService {
  constructor(
    @InjectRepository(FollowUp) private readonly repo: Repository<FollowUp>,
  ) {}

  async create(dto: CreateFollowUpDto): Promise<FollowUp> {
    const entity = this.repo.create({
      logDate: dto.logDate ? new Date(dto.logDate) : null,
      recommendations: dto.recommendations ?? null,
    });
    return this.repo.save(entity);
  }

  async findAll(page = 1, limit = 25): Promise<Paginated<FollowUp>> {
    const [items, total] = await this.repo.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
    });

    return { items, total, page, limit };
  }

  async findOne(id: number): Promise<FollowUp> {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException('Follow up not found');
    return entity;
  }

  async update(id: number, dto: UpdateFollowUpDto): Promise<FollowUp> {
    const entity = await this.findOne(id);

    if (dto.logDate !== undefined) {
      entity.logDate = new Date(dto.logDate);
    }
    if (dto.recommendations !== undefined) {
      entity.recommendations = dto.recommendations;
    }

    return this.repo.save(entity);
  }

  async remove(id: number): Promise<{ deleted: boolean }> {
    const entity = await this.findOne(id);
    await this.repo.remove(entity);
    return { deleted: true };
  }
}
