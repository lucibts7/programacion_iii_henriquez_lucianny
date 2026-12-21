
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehicle } from './vehicle.entity';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';

@Injectable()
export class VehiclesService {
  constructor(
    @InjectRepository(Vehicle)
    private readonly vehicleRepository: Repository<Vehicle>,
  ) {}

  async create(dto: CreateVehicleDto): Promise<Vehicle> {
    const placa = dto.placa.trim().toUpperCase();

    const existente = await this.vehicleRepository.findOne({
      where: { placa },
    });

    if (existente) {
      throw new ConflictException('Ya existe un vehículo con esa placa');
    }

    const vehiculo = this.vehicleRepository.create({
      placa,
      marca: dto.marca.trim(),
      modelo: dto.modelo.trim(),
      tipo: dto.tipo,
      color: dto.color.trim(),
      isActive: dto.isActive ?? true,
    });

    return this.vehicleRepository.save(vehiculo);
  }

  async findAll(): Promise<Vehicle[]> {
    return this.vehicleRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<Vehicle> {
    const vehiculo = await this.vehicleRepository.findOne({ where: { id } });

    if (!vehiculo) {
      throw new NotFoundException(`No existe un vehículo con el id ${id}`);
    }

    return vehiculo;
  }

  async update(id: string, dto: UpdateVehicleDto): Promise<Vehicle> {
    const vehiculo = await this.findOne(id);

    if (dto.placa) {
      const placa = dto.placa.trim().toUpperCase();

      const ocupado = await this.vehicleRepository.findOne({
        where: { placa },
      });

      if (ocupado && ocupado.id !== id) {
        throw new ConflictException('Ya existe un vehículo con esa placa');
      }

      vehiculo.placa = placa;
    }

    if (dto.marca !== undefined) vehiculo.marca = dto.marca.trim();
    if (dto.modelo !== undefined) vehiculo.modelo = dto.modelo.trim();
    if (dto.tipo !== undefined) vehiculo.tipo = dto.tipo;
    if (dto.color !== undefined) vehiculo.color = dto.color.trim();
    if (dto.isActive !== undefined) vehiculo.isActive = dto.isActive;

    return this.vehicleRepository.save(vehiculo);
  }

  async remove(id: string): Promise<void> {
    const vehiculo = await this.findOne(id);
    await this.vehicleRepository.remove(vehiculo);
  }
}
