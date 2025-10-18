import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';
@Entity('wells')
export class Well {
  @PrimaryGeneratedColumn()
  id: number;
  @Column({ nullable: true })
  code: string;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  area: string;

  @Column({ nullable: true })
  coordinates: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
