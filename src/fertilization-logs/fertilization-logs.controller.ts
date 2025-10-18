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
import { FertilizationLogsService } from './fertilization-logs.service';
import { CreateFertilizationLogDto } from './dto/create-fertilization-log.dto';
import { UpdateFertilizationLogDto } from './dto/update-fertilization-log.dto';

@Controller('fertilization-logs')
export class FertilizationLogsController {
  constructor(private readonly service: FertilizationLogsService) {}

  @Post()
  create(@Body() dto: CreateFertilizationLogDto) {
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
    @Body() dto: UpdateFertilizationLogDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
