import { IsOptional, IsString } from 'class-validator';
export class CreateAuditorDto {
  @IsOptional() @IsString() code?: string;
  @IsOptional() @IsString() name?: string;
}
