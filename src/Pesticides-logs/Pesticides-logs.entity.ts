import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('pesticides_logs')
export class PesticidesLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  sector: string;

  @Column()
  crop: string;

  @Column()
  pesticide: string;

  @Column({ nullable: true })
  affectedArea: string;

  @Column({ name: 'infection_status', nullable: true })
  infectionStatus: string;
}
