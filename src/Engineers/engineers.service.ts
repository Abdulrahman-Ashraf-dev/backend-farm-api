import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere, Like } from 'typeorm';
import { Engineer } from './Engineers.entity';
import { CreateEngineerDto } from './dto/create-engineer.dto';
import { UpdateEngineerDto } from './dto/update-engineer.dto';

type Paginated<T> = { items: T[]; total: number; page: number; limit: number };

@Injectable()
export class EngineersService {
  constructor(@InjectRepository(Engineer) private repo: Repository<Engineer>) {}

  create(dto: CreateEngineerDto) {
    return this.repo.save(this.repo.create(dto));
  }

  async findAll(
    page = 1,
    limit = 25,
    q?: string,
  ): Promise<Paginated<Engineer>> {
    const where: FindOptionsWhere<Engineer>[] = q
      ? [{ code: Like(`%${q}%`) }, { name: Like(`%${q}%`) }]
      : [];
    const [items, total]: [Engineer[], number] = await this.repo.findAndCount({
      where: where.length ? where : undefined,
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
    });
    return { items, total, page, limit };
  }

  async findOne(id: number): Promise<Engineer> {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException('Engineer not found');
    return entity;
  }

  async update(id: number, dto: UpdateEngineerDto): Promise<Engineer> {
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
