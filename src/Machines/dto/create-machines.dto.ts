import { IsString } from 'class-validator';

export class CreateMachineDto {
  @IsString()
  code: string;

  @IsString()
  name: string;
}
