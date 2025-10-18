import { PartialType } from '@nestjs/mapped-types';
import { CreatePestLogDto } from './create-pest-log.dto';
export class UpdatePestLogDto extends PartialType(CreatePestLogDto) {}
