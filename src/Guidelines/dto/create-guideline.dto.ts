import { IsString, IsOptional } from 'class-validator';

export class CreateGuidelineDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;
}
