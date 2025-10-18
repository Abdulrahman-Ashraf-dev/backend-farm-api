import { IsOptional, IsInt, IsNumber, IsString } from 'class-validator';

export class CreateWateringLogDto {
  @IsOptional() @IsInt() programId?: number;
  @IsOptional() @IsString() generatorStart?: string;
  @IsOptional() @IsString() generatorEnd?: string;
  @IsOptional() @IsNumber() wateringHours?: number;
  @IsOptional() @IsNumber() wateringMeterStart?: number;
  @IsOptional() @IsNumber() wateringMeterEnd?: number;
  @IsOptional() @IsString() notes?: string;
  @IsOptional() @IsString() date?: string; // YYYY-MM-DD
}
