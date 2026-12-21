
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ParkingRecord } from './parking-record.entity';
import { Vehicle } from '../vehicles/vehicle.entity';
import { CreateParkingRecordDto } from './dto/create-parking-record.dto';
import { UpdateParkingRecordDto } from './dto/update-parking-record.dto';

@Injectable()
export class ParkingRecordsService {
  constructor(
    @InjectRepository(ParkingRecord)
    private readonly parkingRecordRepository: Repository<ParkingRecord>,

    @InjectRepository(Vehicle)
    private readonly vehicleRepository: Repository<Vehicle>,
  ) {}

  private async buscarVehiculo(vehicleId: string): Promise<Vehicle> {
    const vehiculo = await this.vehicleRepository.findOne({
      where: { id: vehicleId },
    });

    if (!vehiculo) {
      throw new NotFoundException(`No existe un vehículo con el id ${vehicleId}`);
    }

    return vehiculo;
  }

  async create(dto: CreateParkingRecordDto): Promise<ParkingRecord> {
    const vehiculo = await this.buscarVehiculo(dto.vehicleId);

    const registro = this.parkingRecordRepository.create({
      fechaIngreso: new Date(dto.fechaIngreso),
      fechaSalida: dto.fechaSalida ? new Date(dto.fechaSalida) : null,
      tarifaHora: dto.tarifaHora,
      totalPagar: dto.totalPagar ?? 0,
      estado: dto.estado ?? 'activo',
      vehiculo,
    });

    return this.parkingRecordRepository.save(registro);
  }

  async findAll(): Promise<ParkingRecord[]> {
    return this.parkingRecordRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<ParkingRecord> {
    const registro = await this.parkingRecordRepository.findOne({
      where: { id },
    });

    if (!registro) {
      throw new NotFoundException(`No existe un registro de estacionamiento con el id ${id}`);
    }

    return registro;
  }

  async update(id: string, dto: UpdateParkingRecordDto): Promise<ParkingRecord> {
    const registro = await this.findOne(id);

    if (dto.vehicleId) {
      registro.vehiculo = await this.buscarVehiculo(dto.vehicleId);
    }

    if (dto.fechaIngreso !== undefined) {
      registro.fechaIngreso = new Date(dto.fechaIngreso);
    }

    if (dto.fechaSalida !== undefined) {
      registro.fechaSalida = dto.fechaSalida ? new Date(dto.fechaSalida) : null;
    }

    if (dto.tarifaHora !== undefined) registro.tarifaHora = dto.tarifaHora;
    if (dto.totalPagar !== undefined) registro.totalPagar = dto.totalPagar;
    if (dto.estado !== undefined) registro.estado = dto.estado;

    return this.parkingRecordRepository.save(registro);
  }

  async remove(id: string): Promise<void> {
    const registro = await this.findOne(id);
    await this.parkingRecordRepository.remove(registro);
  }
}
