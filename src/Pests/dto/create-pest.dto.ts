import { IsOptional, IsString, IsNumber } from 'class-validator';
export class CreatePestDto {
  @IsOptional() @IsString() code?: string;
  @IsOptional() @IsString() name?: string;
  @IsOptional() @IsString() pesticide?: string;
  @IsOptional() @IsNumber() dose?: number;
  @IsOptional() @IsString() infectedCrop?: string;
  @IsOptional() @IsString() season?: string;
}
