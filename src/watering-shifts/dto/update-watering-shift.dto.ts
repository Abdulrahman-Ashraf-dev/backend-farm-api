import { PartialType } from '@nestjs/mapped-types';
import { CreateWateringShiftDto } from './create-watering-shift.dto';
export class UpdateWateringShiftDto extends PartialType(
  CreateWateringShiftDto,
) {}
