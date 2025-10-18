import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { WateringProgram } from '../watering-programs/watering-program.entity';

@Entity('watering_shifts')
export class WateringShift {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'program_id' })
  programId: number;

  @ManyToOne(() => WateringProgram, (p) => p.shifts, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'program_id' })
  program: WateringProgram;

  @Column({ name: 'number_of_crops', type: 'int', nullable: true })
  numberOfCrops: number;

  @Column({ type: 'int', nullable: true })
  hours: number;

  @Column({ type: 'double', nullable: true })
  area: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
