import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('guideline')
export class Guideline {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  task: string;

  @Column()
  type: string;

  @Column({ nullable: true })
  order: number;

  @Column()
  status: string;

  @Column({ name: 'when_to_act', nullable: true })
  whenToAct: string;
  dueDate: any;
  description: string;
  title: string;
}
