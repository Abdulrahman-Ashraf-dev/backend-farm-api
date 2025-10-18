import { PartialType } from '@nestjs/mapped-types';
import { CreateFertilizationShiftDto } from './create-fertilization-shift.dto';

export class UpdateFertilizationShiftDto extends PartialType(
  CreateFertilizationShiftDto,
) {}
