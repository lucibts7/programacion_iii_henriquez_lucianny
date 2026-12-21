
import {
  IsDateString,
  IsIn,
  IsNumber,
  IsOptional,
  IsUUID,
  Min,
} from 'class-validator';

export class CreateParkingRecordDto {
  @IsDateString()
  fechaIngreso!: string;

  @IsOptional()
  @IsDateString()
  fechaSalida?: string;

  @IsNumber()
  @Min(0)
  tarifaHora!: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  totalPagar?: number;

  @IsOptional()
  @IsIn(['activo', 'finalizado'])
  estado?: string;

  @IsUUID('4', { message: 'vehicleId debe ser un UUID válido' })
  vehicleId!: string;
}
