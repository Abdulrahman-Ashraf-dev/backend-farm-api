import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity('insect_traps_logs')
export class InsectTrapLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  trap: string;

  @Column({ type: 'date' })
  setupDate: Date;

  @Column({ nullable: true })
  notes: string;
   logDate: Date;
   capturedInsects: number;
}
