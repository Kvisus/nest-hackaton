import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateProjectDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(100)
  name!: string;

  @IsString()
  @IsOptional()
  @MinLength(3)
  @MaxLength(1000)
  description?: string;

  @IsString()
  @IsOptional()
  @IsUrl()
  demoUrl?: string;
}
