import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateBlockDto {
  @IsString()
  code: string;

  @IsString()
  name: string;

  @IsInt()
  sectorId: number;

  @IsOptional()
  @IsInt()
  area?: number;
}
