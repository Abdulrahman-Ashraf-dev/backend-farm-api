import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('rodent_traps_logs')
export class RodentTrapLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  trap: string;

  @Column({ type: 'date' })
  setupDate: Date;

  @Column({ nullable: true })
  notes: string;

  @Column({ name: 'food_%', type: 'double', nullable: true })
  foodPercent: number;
}
