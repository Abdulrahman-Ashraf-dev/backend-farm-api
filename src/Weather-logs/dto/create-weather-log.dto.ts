import { IsOptional, IsNumber } from 'class-validator';

export class CreateWeatherLogDto {
  @IsOptional() @IsNumber() temperature?: number;
  @IsOptional() @IsNumber() wind?: number;
  @IsOptional() @IsNumber() humidity?: number;
}
