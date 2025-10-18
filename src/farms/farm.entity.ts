import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';

import { Sector } from '../sectors/sectors.entity';

@Entity('farms')
export class Farm {
  @PrimaryGeneratedColumn()
  id: number;
  @Column({ unique: true, nullable: true })
  code: string;

  @Column({ nullable: true })
  name: string;

  @Column({ type: 'double', nullable: true })
  area: number;

  @Column({ nullable: true })
  coordinates: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => Sector, (sector) => sector.farm, { cascade: false })
  sectors: Sector[];
}
