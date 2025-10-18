import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('pest_logs')
export class PestLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  crop: string;

  @Column()
  pest: string;

  @Column({ name: 'crop_status', nullable: true })
  cropStatus: string;

  @Column({ name: 'action_status', nullable: true })
  actionStatus: string;
}
