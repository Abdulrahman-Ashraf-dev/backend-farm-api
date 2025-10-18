import { IsOptional, IsString, IsNumber, IsInt } from 'class-validator';
export class CreateFertilizationProgramDto {
  @IsOptional() @IsString() name?: string;
  @IsOptional() @IsString() fertilizer?: string;
  @IsOptional() @IsNumber() dosePerCrop?: number;
  @IsOptional() @IsNumber() dosePerAcre?: number;
  @IsOptional() @IsString() crop?: string;
  @IsOptional() @IsNumber() totalFertilizationArea?: number;
  @IsOptional() @IsInt() totalCrops?: number;
  @IsOptional() @IsString() scheduleTime?: string;
  @IsOptional() @IsString() drainage?: string;
}
