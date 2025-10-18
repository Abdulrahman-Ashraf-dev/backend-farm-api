import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('rodent_traps')
export class RodentTrap {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  code: string;

  @Column()
  type: string;

  @Column()
  sector: string;

  @Column()
  block: string;
}
