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
import { FungiLogsService } from './fungi-logs.service';
import { CreateFungiLogDto } from './dto/create-fungi-log.dto';
import { UpdateFungiLogDto } from './dto/update-fungi-log.dto';

@Controller('fungi-logs')
export class FungiLogsController {
  constructor(private readonly service: FungiLogsService) {}

  @Post()
  create(@Body() dto: CreateFungiLogDto) {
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
    @Body() dto: UpdateFungiLogDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
