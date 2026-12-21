
import {
  IsBoolean,
  IsIn,
  IsOptional,
  IsString,
  Length,
  Matches,
} from 'class-validator';

export class CreateVehicleDto {
  @IsString()
  @Length(6, 10, { message: 'La placa debe tener entre 6 y 10 caracteres' })
  @Matches(/^[A-Z0-9-]+$/, {
    message: 'La placa solo admite letras mayúsculas, números y guiones',
  })
  placa!: string;

  @IsString()
  @Length(2, 50)
  marca!: string;

  @IsString()
  @Length(2, 50)
  modelo!: string;

  @IsString()
  @IsIn(
    ['automovil', 'motocicleta', 'camioneta', 'bicicleta', 'bus', 'camion'],
    { message: 'El tipo de vehículo no es válido' },
  )
  tipo!: string;

  @IsString()
  @Length(3, 30)
  color!: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
