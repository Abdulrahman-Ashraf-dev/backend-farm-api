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
import { PestLogsService } from './pest-logs.service';
import { PestLog } from './pest-log.entity';

@Controller('pest-logs')
export class PestLogsController {
  constructor(private readonly service: PestLogsService) {}

  @Get()
  findAll(): Promise<PestLog[]> {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<PestLog> {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<PestLog>) {
    return this.service.create(data);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<PestLog>,
  ) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
