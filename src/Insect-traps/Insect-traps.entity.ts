import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('insect_traps')
export class InsectTrap {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  code: string;

  @Column()
  type: string;

  @Column()
  sector: string;

  @Column({ nullable: true })
  acetate: string;
}
