import { IsString } from 'class-validator';

export class CreateInsectTrapDto {
  @IsString()
  code: string;

  @IsString()
  location: string;
}
