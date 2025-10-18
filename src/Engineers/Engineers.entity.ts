import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity('engineers')
export class Engineer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  code: string;

  @Column()
  name: string;
}
