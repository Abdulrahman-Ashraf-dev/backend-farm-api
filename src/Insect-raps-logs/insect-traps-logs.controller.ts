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
import { InsectTrapsLogsService } from './insect-traps-logs.service';
import { CreateInsectTrapLogDto } from './dto/create-insect-traps-logs.dto';
import { UpdateInsectTrapLogDto } from './dto/update-insect-traps-logs.dto';

@Controller('insect-traps-logs')
export class InsectTrapsLogsController {
  constructor(private readonly service: InsectTrapsLogsService) {}

  @Post()
  create(@Body() dto: CreateInsectTrapLogDto) {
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
    @Body() dto: UpdateInsectTrapLogDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
