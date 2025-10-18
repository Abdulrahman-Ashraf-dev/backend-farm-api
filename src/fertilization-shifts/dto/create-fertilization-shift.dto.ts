import { IsInt, IsNumber, IsOptional } from 'class-validator';

export class CreateFertilizationShiftDto {
  @IsInt() programId: number;
  @IsOptional() @IsInt() numberOfCrops?: number;
  @IsOptional() @IsInt() hours?: number;
  @IsOptional() @IsNumber() area?: number;
  @IsOptional() @IsNumber() dose?: number;
}
