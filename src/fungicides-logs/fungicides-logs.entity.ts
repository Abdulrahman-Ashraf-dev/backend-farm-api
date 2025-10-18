import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Fungi } from '../fungi/fungi.entity';

@Entity('fungicides_logs')
export class FungicidesLog {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Fungi, (fungi) => fungi.fungicidesLogs, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'fungi_id' })
  fungi: Fungi;

  @Column()
  date: Date;

  @Column({ nullable: true })
  fungicide: string;

  @Column({ nullable: true })
  dosage: string;
}
