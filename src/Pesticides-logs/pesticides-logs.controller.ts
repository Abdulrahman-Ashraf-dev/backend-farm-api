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
import { PesticidesLogsService } from './pesticides-logs.service';
import { CreatePesticideLogDto } from './dto/create-pesticides-log.dto';
import { UpdatePesticideLogDto } from './dto/update-pesticides-log.dto';

@Controller('pesticides-logs')
export class PesticidesLogsController {
  constructor(private readonly service: PesticidesLogsService) {}

  @Post()
  create(@Body() dto: CreatePesticideLogDto) {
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
    @Body() dto: UpdatePesticideLogDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
