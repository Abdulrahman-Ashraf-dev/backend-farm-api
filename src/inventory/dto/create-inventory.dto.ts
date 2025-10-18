import { IsOptional, IsString, IsNumber } from 'class-validator';

export class CreateInventoryDto {
  @IsOptional() @IsString() code?: string;
  @IsOptional() @IsString() commonName?: string;
  @IsOptional() @IsString() tradeName?: string;
  @IsOptional() @IsString() manufacturingCompany?: string;
  @IsOptional() @IsNumber() quantity?: number;
  @IsOptional() @IsString() activeIngredient?: string;
  @IsOptional() @IsString() measuringUnit?: string;
  @IsOptional() @IsNumber() price?: number;
  @IsOptional() @IsString() type?: string;
  @IsOptional() @IsString() notes?: string;
}
