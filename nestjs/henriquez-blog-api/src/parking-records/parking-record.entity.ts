
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Vehicle } from '../vehicles/vehicle.entity';

@Entity('parking_records')
export class ParkingRecord {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'timestamp' })
  fechaIngreso!: Date;

  @Column({ type: 'timestamp', nullable: true })
  fechaSalida!: Date | null;

  @Column({ type: 'float' })
  tarifaHora!: number;

  @Column({ type: 'float', default: 0 })
  totalPagar!: number;

  @Column({ default: 'activo' })
  estado!: string;

  @ManyToOne(() => Vehicle, (vehicle) => vehicle.registros, {
    eager: true,
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'vehicle_id' })
  vehiculo!: Vehicle;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}
