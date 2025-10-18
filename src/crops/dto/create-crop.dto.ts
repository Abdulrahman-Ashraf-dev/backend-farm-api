import { IsInt, IsString, IsOptional } from 'class-validator';

export class CreateCropDto {
  @IsString()
  code: string;

  @IsString()
  name: string;

  @IsOptional()
  @IsInt()
  blockId?: number;
}
