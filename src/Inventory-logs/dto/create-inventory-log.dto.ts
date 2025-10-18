import { IsNotEmpty, IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateInventoryLogDto {
  @IsNotEmpty()
  @IsString()
  action: string;

  @IsOptional()
  @IsNumber()
  quantity?: number;
}
