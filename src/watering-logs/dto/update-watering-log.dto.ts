import { PartialType } from '@nestjs/mapped-types';
import { CreateWateringLogDto } from './create-watering-log.dto';
export class UpdateWateringLogDto extends PartialType(CreateWateringLogDto) {}
