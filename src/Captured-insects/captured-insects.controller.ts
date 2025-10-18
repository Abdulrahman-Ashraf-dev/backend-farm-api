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
import { CapturedInsectsService } from './captured-insects.service';
import { CreateCapturedInsectDto } from './dto/create-captured-insect.dto';
import { UpdateCapturedInsectDto } from './dto/update-captured-insect.dto';

@Controller('captured-insects')
export class CapturedInsectsController {
  constructor(private readonly service: CapturedInsectsService) {}

  @Post()
  create(@Body() dto: CreateCapturedInsectDto) {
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
    @Body() dto: UpdateCapturedInsectDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
