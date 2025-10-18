import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { InventoryLog } from '../Inventory-logs/inventory-logs.entity';
@Entity('inventory')
export class Inventory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, nullable: true })
  code: string;

  @Column({ name: 'common_name', nullable: true })
  commonName: string;

  @Column({ name: 'trade_name', nullable: true })
  tradeName: string;

  @Column({ name: 'manufacturing_company', nullable: true })
  manufacturingCompany: string;

  @Column({ type: 'double', nullable: true })
  quantity: number;

  @Column({ name: 'active_ingredient', nullable: true })
  activeIngredient: string;

  @Column({ name: 'measuring_unit', nullable: true })
  measuringUnit: string;

  @Column({ type: 'double', nullable: true })
  price: number;

  @Column({ nullable: true })
  type: string;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => InventoryLog, (l) => l.inventory)
  logs: InventoryLog[];
}
