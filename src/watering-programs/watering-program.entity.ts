import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Block } from '../blocks/block.entity';
import { WateringShift } from '../watering-shifts/watering-shift.entity';
import { WateringLog } from '../watering-logs/watering-log.entity';

@Entity('watering_programs')
export class WateringProgram {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'block_id', nullable: true })
  blockId: number;

  @ManyToOne(() => Block, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'block_id' })
  block: Block;

  @Column({ name: 'well_id', nullable: true })
  wellId: number;
  @Column({ name: 'well_drainage_m3', type: 'double', nullable: true })
  wellDrainageM3: number;

  @Column({ name: 'watering_liter_per_crop', type: 'double', nullable: true })
  wateringLiterPerCrop: number;

  @Column({ name: 'water_frequency_per_week', type: 'int', nullable: true })
  waterFrequencyPerWeek: number;

  @Column({ type: 'double', nullable: true })
  pressure: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => WateringShift, (s) => s.program)
  shifts: WateringShift[];

  @OneToMany(() => WateringLog, (l) => l.program)
  logs: WateringLog[];
}
