import { Sector } from 'src/sectors/sectors.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from 'typeorm';

@Entity('blocks')
export class Block {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  sector_id: number;

  @ManyToOne(() => Sector, (sector) => sector.blocks, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  @JoinColumn({ name: 'sector_id' })
  sector: Sector;

  @Column({ nullable: true })
  code: string;

  @Column({ nullable: true })
  name: string;

  @Column({ type: 'double', nullable: true })
  area: number;

  @Column({ nullable: true })
  coordinates: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
