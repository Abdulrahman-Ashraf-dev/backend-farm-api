import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Fungi } from '../fungi/fungi.entity';

@Entity('fungi_logs')
export class FungiLog {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Fungi, (fungi) => fungi.logs, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'fungi_id' })
  fungi: Fungi;

  @Column()
  date: Date;

  @Column({ nullable: true })
  severity: string;
}
