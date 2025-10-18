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
import { FertilizationShiftsService } from './fertilization-shifts.service';
import { CreateFertilizationShiftDto } from './dto/create-fertilization-shift.dto';
import { UpdateFertilizationShiftDto } from './dto/update-fertilization-shift.dto';

@Controller('fertilization-shifts')
export class FertilizationShiftsController {
  constructor(private readonly service: FertilizationShiftsService) {}

  @Post()
  create(@Body() dto: CreateFertilizationShiftDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '25',
  ) {
    return this.service.findAll(Number(page), Number(limit));
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFertilizationShiftDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
