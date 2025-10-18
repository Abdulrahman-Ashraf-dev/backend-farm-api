import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('captured_insects')
export class CapturedInsect {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  male: number;

  @Column()
  females: number;

  @Column()
  trap: string;

  @Column()
  insectType: string;
}
