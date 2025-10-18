import { PartialType } from '@nestjs/mapped-types';
import { CreateFungicidesLogDto } from './create-fungicides-log.dto';

export class UpdateFungicidesLogDto extends PartialType(
  CreateFungicidesLogDto,
) {}
