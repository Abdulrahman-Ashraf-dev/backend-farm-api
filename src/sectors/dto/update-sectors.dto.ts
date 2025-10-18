import { PartialType } from '@nestjs/mapped-types';
import { CreateSectorDto } from './create-sectors.dto';

export class UpdateSectorDto extends PartialType(CreateSectorDto) {}
