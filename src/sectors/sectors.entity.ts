import { Block } from 'src/blocks/block.entity';
import { Farm } from 'src/farms/farm.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  JoinColumn,
} from 'typeorm';

@Entity('sectors')
export class Sector {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  farm_id: number;

  @ManyToOne(() => Farm, (farm) => farm.sectors, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  @JoinColumn({ name: 'farm_id' })
  farm: Farm;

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

  @OneToMany(() => Block, (block) => block.sector)
  blocks: Block[];
}
