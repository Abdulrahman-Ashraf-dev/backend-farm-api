import { IsInt, IsString } from 'class-validator';

export class CreateSectorDto {
  @IsString()
  code: string;

  @IsString()
  name: string;

  @IsInt()
  farmId: number;
}
