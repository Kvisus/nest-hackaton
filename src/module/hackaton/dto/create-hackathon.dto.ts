import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateHackathonDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  title!: string;

  @IsString()
  @IsNotEmpty()
  description!: string;
}
