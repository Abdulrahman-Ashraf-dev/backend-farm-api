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
import { InsectTrapsService } from './insect-traps.service';
import { CreateInsectTrapDto } from './dto/create-insect-traps.dto';
import { UpdateInsectTrapDto } from './dto/update-insect-traps.dto';

@Controller('insect-traps')
export class InsectTrapsController {
  constructor(private readonly service: InsectTrapsService) {}

  @Post()
  create(@Body() dto: CreateInsectTrapDto) {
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
    @Body() dto: UpdateInsectTrapDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
