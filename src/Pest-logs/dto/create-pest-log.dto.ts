import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreatePestLogDto {
  @IsInt()
  pestId: number;

  @IsOptional()
  @IsString()
  cropStatus?: string;

  @IsOptional()
  @IsString()
  actionStatus?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
