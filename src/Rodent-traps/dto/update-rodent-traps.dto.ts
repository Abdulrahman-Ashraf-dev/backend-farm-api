import { PartialType } from '@nestjs/mapped-types';
import { CreateRodentTrapDto } from './create-rodent-traps.dto';

export class UpdateRodentTrapDto extends PartialType(CreateRodentTrapDto) {}
