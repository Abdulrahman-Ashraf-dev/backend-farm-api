import { PartialType } from '@nestjs/mapped-types';
import { CreateFungiLogDto } from './create-fungi-log.dto';

export class UpdateFungiLogDto extends PartialType(CreateFungiLogDto) {}
