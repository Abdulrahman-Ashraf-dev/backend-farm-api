import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { FertilizationProgram } from '../fertilization-programs/fertilization-program.entity';

@Entity('fertilization_shifts')
export class FertilizationShift {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'program_id' })
  programId: number;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-return
  @ManyToOne(() => FertilizationProgram, (program) => program.shifts, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'program_id' })
  program: FertilizationProgram;

  @Column({ name: 'number_of_crops', type: 'int', nullable: true })
  numberOfCrops: number;

  @Column({ type: 'int', nullable: true })
  hours: number;

  @Column({ type: 'double', nullable: true })
  area: number;

  @Column({ type: 'double', nullable: true })
  dose: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
