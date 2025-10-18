import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from 'typeorm';

import { Sector } from '../sectors/sectors.entity';

import { Block } from '../blocks/block.entity';

@Entity('crops')
export class Crop {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  sector_id: number;

  @ManyToOne(() => Sector, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'sector_id' })
  sector: Sector;

  @Column({ nullable: true })
  block_id: number;

  @ManyToOne(() => Block, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'block_id' })
  block: Block;

  @Column({ nullable: true })
  code: string;

  @Column({ name: 'crop_name', nullable: true })
  cropName: string;
  @Column({ nullable: true })
  variety: string;

  @Column({ type: 'double', nullable: true, name: 'planted_area' })
  plantedArea: number;

  @Column({ type: 'boolean', default: false, name: 'in_nursery' })
  inNursery: boolean;

  @Column({ type: 'date', nullable: true, name: 'plantation_date' })
  plantationDate: string;

  @Column({ type: 'date', nullable: true, name: 'harvest_date' })
  harvestDate: string;
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
