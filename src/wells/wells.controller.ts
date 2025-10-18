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
import { WellsService } from './wells.service';
import { CreateWellDto } from './dto/create-well.dto';
import { UpdateWellDto } from './dto/update-well.dto';
@Controller('wells')
export class WellsController {
  constructor(private readonly service: WellsService) {}
  @Post()
  create(@Body() dto: CreateWellDto) {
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
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateWellDto) {
    return this.service.update(id, dto);
  }
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
