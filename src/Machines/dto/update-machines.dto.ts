import { PartialType } from '@nestjs/mapped-types';
import { CreateMachineDto } from './create-machines.dto';

export class UpdateMachineDto extends PartialType(CreateMachineDto) {}
