
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ParkingRecordsService } from './parking-records.service';
import { ParkingRecordsController } from './parking-records.controller';
import { ParkingRecord } from './parking-record.entity';
import { Vehicle } from '../vehicles/vehicle.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ParkingRecord, Vehicle])],
  controllers: [ParkingRecordsController],
  providers: [ParkingRecordsService],
  exports: [ParkingRecordsService],
})
export class ParkingRecordsModule {}
