import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('diseases')
export class Disease {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  code: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  cause: string;

  @Column({ nullable: true })
  pest: string;

  @Column({ nullable: true })
  fungus: string;

  @Column({ nullable: true })
  symptoms: string;
}
