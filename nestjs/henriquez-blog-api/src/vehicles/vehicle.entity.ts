import { ParkingRecord } from '../parking-records/parking-record.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('vehicles')
export class Vehicle {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true, length: 10 })
  placa!: string;

  @Column({ length: 50 })
  marca!: string;

  @Column({ length: 50 })
  modelo!: string;

  @Column({ length: 30 })
  tipo!: string;

  @Column({ length: 30 })
  color!: string;

  @Column({ default: true })
  isActive!: boolean;

  @OneToMany(() => ParkingRecord, (parkingRecord) => parkingRecord.vehiculo)
  registros!: ParkingRecord[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}
