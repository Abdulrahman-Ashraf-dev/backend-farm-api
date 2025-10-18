import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { FungicidesLogsService } from './fungicides-logs.service';
import { CreateFungicidesLogDto } from './dto/create-fungicides-log.dto';
import { UpdateFungicidesLogDto } from './dto/update-fungicides-log.dto';

@Controller('fungicides-logs')
export class FungicidesLogsController {
  constructor(private readonly service: FungicidesLogsService) {}

  @Post()
  create(@Body() dto: CreateFungicidesLogDto) {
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
    @Body() dto: UpdateFungicidesLogDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
