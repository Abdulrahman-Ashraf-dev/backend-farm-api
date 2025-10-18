import { IsString } from 'class-validator';

export class CreateRodentTrapDto {
  @IsString()
  code: string;

  @IsString()
  location: string;
}
