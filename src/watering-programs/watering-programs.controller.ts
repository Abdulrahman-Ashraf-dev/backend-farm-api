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
import { WateringProgramsService } from './watering-programs.service';
import { CreateWateringProgramDto } from './dto/create-watering-program.dto';
import { UpdateWateringProgramDto } from './dto/update-watering-program.dto';
@Controller('watering-programs')
export class WateringProgramsController {
  constructor(private readonly service: WateringProgramsService) {}
  @Post()
  create(@Body() dto: CreateWateringProgramDto) {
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
    @Body() dto: UpdateWateringProgramDto,
  ) {
    return this.service.update(id, dto);
  }
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
