import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WeatherLog } from './Weather-logs.entity';
import { CreateWeatherLogDto } from './dto/create-weather-log.dto';
import { UpdateWeatherLogDto } from './dto/update-weather-log.dto';

type Paginated<T> = { items: T[]; total: number; page: number; limit: number };

@Injectable()
export class WeatherLogsService {
  constructor(
    @InjectRepository(WeatherLog) private repo: Repository<WeatherLog>,
  ) {}

  create(dto: CreateWeatherLogDto) {
    return this.repo.save(this.repo.create(dto));
  }

  async findAll(page = 1, limit = 25): Promise<Paginated<WeatherLog>> {
    const [items, total]: [WeatherLog[], number] = await this.repo.findAndCount(
      {
        skip: (page - 1) * limit,
        take: limit,
        order: { id: 'DESC' },
      },
    );
    return { items, total, page, limit };
  }

  async findOne(id: number): Promise<WeatherLog> {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException('Weather log not found');
    return entity;
  }

  async update(id: number, dto: UpdateWeatherLogDto): Promise<WeatherLog> {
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
