import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { WateringProgram } from '../watering-programs/watering-program.entity';

@Entity('watering_logs')
export class WateringLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'program_id', nullable: true })
  programId: number;

  @ManyToOne(() => WateringProgram, (p) => p.logs, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'program_id' })
  program: WateringProgram;

  @Column({ name: 'generator_start', type: 'datetime', nullable: true })
  generatorStart: Date;

  @Column({ name: 'generator_end', type: 'datetime', nullable: true })
  generatorEnd: Date;

  @Column({ name: 'watering_hours', type: 'double', nullable: true })
  wateringHours: number;

  @Column({ name: 'watering_meter_start', type: 'double', nullable: true })
  wateringMeterStart: number;

  @Column({ name: 'watering_meter_end', type: 'double', nullable: true })
  wateringMeterEnd: number;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @Column({ type: 'date', nullable: true })
  date: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
