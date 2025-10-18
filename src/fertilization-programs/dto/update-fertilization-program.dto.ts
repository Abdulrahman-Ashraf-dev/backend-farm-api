import { PartialType } from '@nestjs/mapped-types';
import { CreateFertilizationProgramDto } from './create-fertilization-program.dto';

export class UpdateFertilizationProgramDto extends PartialType(
  CreateFertilizationProgramDto,
) {}
