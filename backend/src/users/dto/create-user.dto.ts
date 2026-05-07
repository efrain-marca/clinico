import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { Roles } from '../../auth/role.enum';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string = '';

  @IsEmail()
  email: string = '';

  @IsString()
  @MinLength(6)
  password: string = '';

  @IsEnum(Roles)
  @IsOptional()
  rol?: Roles;
}
