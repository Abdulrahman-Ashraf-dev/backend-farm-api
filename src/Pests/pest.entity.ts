import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('pests')
export class Pest {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  code: string;

  @Column()
  name: string;

  @Column({ name: 'pesticide', nullable: true })
  pesticide: string;

  @Column({ name: 'infected_crop', nullable: true })
  infectedCrop: string;

  @Column({ nullable: true })
  season: string;
}
