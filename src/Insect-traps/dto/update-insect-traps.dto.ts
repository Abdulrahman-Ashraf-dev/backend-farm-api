import { PartialType } from '@nestjs/mapped-types';
import { CreateInsectTrapDto } from './create-insect-traps.dto';

export class UpdateInsectTrapDto extends PartialType(CreateInsectTrapDto) {}
