import { IsOptional, IsInt, IsNumber, IsString } from 'class-validator';

export class CreateFertilizationLogDto {
  @IsOptional() @IsInt() programId?: number;
  @IsOptional() @IsInt() sectorId?: number;
  @IsOptional() @IsString() crop?: string;
  @IsOptional() @IsNumber() totalFertilizationArea?: number;
  @IsOptional() @IsInt() totalCrops?: number;
  @IsOptional() @IsNumber() doseUsed?: number;
  @IsOptional() @IsNumber() doseNotUsed?: number;
  @IsOptional() @IsString() reason?: string;
  @IsOptional() @IsString() date?: string; // YYYY-MM-DD
}
