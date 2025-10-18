import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { FertilizationProgram } from '../fertilization-programs/fertilization-program.entity';
import { Sector } from '../sectors/sectors.entity';

@Entity('fertilization_logs')
export class FertilizationLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'program_id', nullable: true })
  programId: number;

//eslint-disable-next-line @typescript-eslint/no-unsafe-return
  @ManyToOne(() => FertilizationProgram, (p) => p.logs, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'program_id' })
  program: FertilizationProgram;

  @Column({ name: 'sector_id', nullable: true })
  sectorId: number;

  @ManyToOne(() => Sector, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'sector_id' })
  sector: Sector;

  @Column({ nullable: true })
  crop: string;

  @Column({ name: 'total_fertilization_area', type: 'double', nullable: true })
  totalFertilizationArea: number;

  @Column({ name: 'total_crops', type: 'int', nullable: true })
  totalCrops: number;

  @Column({ name: 'dose_used', type: 'double', nullable: true })
  doseUsed: number;

  @Column({ name: 'dose_not_used', type: 'double', nullable: true })
  doseNotUsed: number;

  @Column({ type: 'text', nullable: true })
  reason: string;

  @Column({ type: 'date', nullable: true })
  date: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
