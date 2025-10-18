import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InventoryLog } from './inventory-logs.entity';
import { CreateInventoryLogDto } from './dto/create-inventory-log.dto';
import { UpdateInventoryLogDto } from './dto/update-inventory-log.dto';

@Injectable()
export class InventoryLogsService {
  constructor(
    @InjectRepository(InventoryLog)
    private repo: Repository<InventoryLog>,
  ) {}

  async create(dto: CreateInventoryLogDto): Promise<InventoryLog> {
    const log = this.repo.create(dto as Partial<InventoryLog>); // ✅ نحدد إنه Partial
    return await this.repo.save(log);
  }

  async findAll(): Promise<InventoryLog[]> {
    return await this.repo.find(); // ✅ بيرجع النوع الصحيح
  }

  async findOne(id: number): Promise<InventoryLog> {
    const log = await this.repo.findOne({ where: { id } });
    if (!log) throw new NotFoundException(`InventoryLog ${id} not found`);
    return log;
  }

  async update(id: number, dto: UpdateInventoryLogDto): Promise<InventoryLog> {
    const log = await this.findOne(id);
    Object.assign(log, dto);
    return await this.repo.save(log);
  }

  async remove(id: number): Promise<InventoryLog> {
    const log = await this.findOne(id);
    return await this.repo.remove(log);
  }
}
