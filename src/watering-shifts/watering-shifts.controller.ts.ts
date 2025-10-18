import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  ParseIntPipe,
  Patch,
  Delete,
} from '@nestjs/common';
import { WateringShiftsService } from './watering-shifts.service';
import { CreateWateringShiftDto } from './dto/create-watering-shift.dto';
import { UpdateWateringShiftDto } from './dto/update-watering-shift.dto';

@Controller('watering-shifts')
export class WateringShiftsController {
  constructor(private readonly service: WateringShiftsService) {}

  @Post()
  create(@Body() dto: CreateWateringShiftDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll(@Query('page') page = 1, @Query('limit') limit = 25) {
    return this.service.findAll(Number(page), Number(limit));
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateWateringShiftDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
