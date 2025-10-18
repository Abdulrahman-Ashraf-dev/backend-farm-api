import { IsDateString, IsOptional, IsString } from 'class-validator';

export class CreateFollowUpDto {
  @IsOptional()
  @IsDateString()
  logDate?: string;

  @IsOptional()
  @IsString()
  recommendations?: string;
}
