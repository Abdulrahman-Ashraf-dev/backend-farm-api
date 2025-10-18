import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('machines')
export class Machine {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  code: string;

  @Column()
  machine: string;

  @Column()
  type: string;
}
