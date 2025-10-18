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
import { FertilizationProgramsService } from './fertilization-programs.service';
import { CreateFertilizationProgramDto } from './dto/create-fertilization-program.dto';
import { UpdateFertilizationProgramDto } from './dto/update-fertilization-program.dto';

@Controller('fertilization-programs')
export class FertilizationProgramsController {
  constructor(private readonly service: FertilizationProgramsService) {}

  @Post()
  create(@Body() dto: CreateFertilizationProgramDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll(
    @Query('page') page = 1,
    @Query('limit') limit = 25,
    @Query('q') q?: string,
  ) {
    return this.service.findAll(Number(page), Number(limit), q);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFertilizationProgramDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
