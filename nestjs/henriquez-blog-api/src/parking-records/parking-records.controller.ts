
import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus,
  Param, ParseUUIDPipe, Patch, Post,
} from '@nestjs/common';
import { ParkingRecordsService } from './parking-records.service';
import { CreateParkingRecordDto } from './dto/create-parking-record.dto';
import { UpdateParkingRecordDto } from './dto/update-parking-record.dto';

@Controller('parking-records')
export class ParkingRecordsController {
  constructor(private readonly parkingRecordsService: ParkingRecordsService) {}

  @Post()
  create(@Body() dto: CreateParkingRecordDto) {
    return this.parkingRecordsService.create(dto);
  }

  @Get()
  findAll() {
    return this.parkingRecordsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.parkingRecordsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateParkingRecordDto,
  ) {
    return this.parkingRecordsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.parkingRecordsService.remove(id);
  }
}
