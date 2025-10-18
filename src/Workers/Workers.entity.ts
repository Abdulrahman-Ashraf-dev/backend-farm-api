import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('workers')
export class Worker {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  code: string;

  @Column()
  name: string;
}
