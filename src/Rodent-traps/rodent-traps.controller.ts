import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Patch,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { RodentTrapsService } from './rodent-traps.service';
import { CreateRodentTrapDto } from './dto/create-rodent-traps.dto';
import { UpdateRodentTrapDto } from './dto/update-rodent-traps.dto';

@Controller('rodent-traps')
export class RodentTrapsController {
  constructor(private readonly service: RodentTrapsService) {}

  @Post()
  create(@Body() dto: CreateRodentTrapDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateRodentTrapDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
