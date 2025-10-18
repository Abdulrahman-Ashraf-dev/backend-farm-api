import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { FungiLog } from '../fungi-logs/fungi-logs.entity';
import { FungicidesLog } from '../fungicides-logs/fungicides-logs.entity';

@Entity('fungi')
export class Fungi {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  code: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  season: string;

  @OneToMany(() => FungiLog, (log) => log.fungi, { cascade: true })
  logs: FungiLog[];

  @OneToMany(() => FungicidesLog, (log) => log.fungi, { cascade: true })
  fungicidesLogs: FungicidesLog[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
