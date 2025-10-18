import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Inventory } from '../inventory/inventory.entity';

@Entity('inventory_logs')
export class InventoryLog {
  @PrimaryGeneratedColumn()
  id: number;

  // FK إلى inventory(id) مع ON DELETE SET NULL في SQL، لذا العمود nullable
  @Column({ name: 'inventory_id', nullable: true })
  inventoryId: number | null;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-return
  @ManyToOne(() => Inventory, (i) => i.logs, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'inventory_id' })
  inventory: Inventory | null;

  @Column({ nullable: true })
  product: string | null;

  @Column({ type: 'date', nullable: true })
  date: string | null; // YYYY-MM-DD

  @Column({ type: 'text', nullable: true })
  log: string | null;

  @Column({ name: 'number_of_crops_affected', type: 'int', nullable: true })
  numberOfCropsAffected: number | null;

  @Column({ type: 'double', nullable: true })
  consumption: number | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
