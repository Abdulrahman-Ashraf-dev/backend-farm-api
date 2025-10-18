import { IsOptional, IsString } from 'class-validator';

export class CreateWorkerDto {
  @IsOptional() @IsString() code?: string;
  @IsOptional() @IsString() name?: string;
}
