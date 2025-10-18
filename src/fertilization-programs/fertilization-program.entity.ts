import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { FertilizationShift } from '../fertilization-shifts/fertilization-shift.entity';
import { FertilizationLog } from '../fertilization-logs/fertilization-log.entity';

@Entity('fertilization_programs')
export class FertilizationProgram {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true }) name: string;
  @Column({ nullable: true }) fertilizer: string;
  @Column({ name: 'dose_per_crop', type: 'double', nullable: true })
  dosePerCrop: number;
  @Column({ name: 'dose_per_acre', type: 'double', nullable: true })
  dosePerAcre: number;
  @Column({ nullable: true }) crop: string;
  @Column({ name: 'total_fertilization_area', type: 'double', nullable: true })
  totalFertilizationArea: number;
  @Column({ name: 'total_crops', type: 'int', nullable: true })
  totalCrops: number;
  @Column({ name: 'schedule_time', nullable: true }) scheduleTime: string;
  @Column({ nullable: true }) drainage: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => FertilizationShift, (s) => s.program)
  shifts: FertilizationShift[];
  @OneToMany(() => FertilizationLog, (l) => l.program) logs: FertilizationLog[];
}
