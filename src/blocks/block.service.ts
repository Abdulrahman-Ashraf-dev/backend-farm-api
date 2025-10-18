import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Block } from './block.entity';

@Injectable()
export class BlocksService {
  constructor(
    @InjectRepository(Block)
    private repo: Repository<Block>,
  ) {}

  create(data: Partial<Block>) {
    const block = this.repo.create(data);
    return this.repo.save(block);
  }

  findAll() {
    return this.repo.find({ relations: ['sector', 'crops'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['sector', 'crops'] });
  }

  async update(id: number, data: Partial<Block>) {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.repo.delete(id);
    return { deleted: true };
  }
}
