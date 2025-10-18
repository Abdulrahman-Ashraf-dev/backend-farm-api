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
import { DiseasesService } from './diseases.service';
import { Disease } from './diseases.entity';

@Controller('diseases')
export class DiseasesController {
  constructor(private readonly service: DiseasesService) {}

  @Get()
  findAll(): Promise<Disease[]> {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Disease> {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Disease>) {
    return this.service.create(data);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Disease>,
  ) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
