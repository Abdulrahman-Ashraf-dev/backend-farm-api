import { IsInt, IsNumber, IsOptional } from 'class-validator';
export class CreateWateringProgramDto {
  @IsOptional() @IsInt() blockId?: number;
  @IsOptional() @IsInt() wellId?: number;
  @IsOptional() @IsNumber() wellDrainageM3?: number;
  @IsOptional() @IsNumber() wateringLiterPerCrop?: number;
  @IsOptional() @IsInt() waterFrequencyPerWeek?: number;
  @IsOptional() @IsNumber() pressure?: number;
}
