import { IsOptional, IsString } from 'class-validator';
export class CreateEngineerDto {
  @IsOptional() @IsString() code?: string;
  @IsOptional() @IsString() name?: string;
}
