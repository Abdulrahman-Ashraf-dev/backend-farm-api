import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('auditors')
export class Auditor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  code: string;

  @Column()
  name: string;
}
