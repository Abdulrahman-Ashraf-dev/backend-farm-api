import { IsInt, IsNumber, IsOptional } from 'class-validator';
export class CreateWateringShiftDto {
  @IsInt() programId: number;
  @IsOptional() @IsInt() numberOfCrops?: number;
  @IsOptional() @IsInt() hours?: number;
  @IsOptional() @IsNumber() area?: number;
}
