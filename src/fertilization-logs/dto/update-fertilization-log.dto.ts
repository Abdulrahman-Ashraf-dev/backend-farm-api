import { PartialType } from '@nestjs/mapped-types';
import { CreateFertilizationLogDto } from './create-fertilization-log.dto';
export class UpdateFertilizationLogDto extends PartialType(
  CreateFertilizationLogDto,
) {}
