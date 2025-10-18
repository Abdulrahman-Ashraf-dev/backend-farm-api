import { IsOptional, IsString } from 'class-validator';
export class CreateWellDto {
  @IsOptional() @IsString() code?: string;
  @IsOptional() @IsString() name?: string;
  @IsOptional() @IsString() area?: string;
  @IsOptional() @IsString() coordinates?: string;
}
