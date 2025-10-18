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
import { RodentTrapsLogsService } from './rodent-traps-logs.service';
import { CreateRodentTrapLogDto } from './dto/create-rodent-traps-logs.dto';
import { UpdateRodentTrapLogDto } from './dto/update-rodent-traps-logs.dto';

@Controller('rodent-traps-logs')
export class RodentTrapsLogsController {
  constructor(private readonly service: RodentTrapsLogsService) {}

  @Post()
  create(@Body() dto: CreateRodentTrapLogDto) {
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
    @Body() dto: UpdateRodentTrapLogDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
