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
import { WateringLogsService } from './watering-logs.service';
import { CreateWateringLogDto } from './dto/create-watering-log.dto';
import { UpdateWateringLogDto } from './dto/update-watering-log.dto';

@Controller('watering-logs')
export class WateringLogsController {
  constructor(private readonly service: WateringLogsService) {}

  @Post()
  create(@Body() dto: CreateWateringLogDto) {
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
    @Body() dto: UpdateWateringLogDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
