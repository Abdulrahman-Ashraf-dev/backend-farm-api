import { IsString, IsOptional } from 'class-validator';

export class CreateDiseaseDto {
  @IsString()
  code: string;

  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  treatment?: string;
}
