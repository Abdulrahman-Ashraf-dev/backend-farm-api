// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { IsNotEmpty, IsNumber, IsString, Length } from 'class-validator';

export class CreateFarmDto {
  @IsString()
  @Length(1, 50)
  code: string;

  @IsString()
  @Length(1, 255)
  name: string;

  @IsNumber()
  area: number;

  @IsString()
  @Length(1, 255)
  coordinates: string;
}
