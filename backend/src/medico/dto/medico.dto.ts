import { IsEnum, IsOptional, IsString } from "class-validator";
import { RolPersonal } from "src/auth/role.enum";

export class MedicoDto {
    @IsString()
    nombre: string = '';

    @IsString()
    apellido: string = '';
    
    @IsString()
    especialidad: string = '';

    @IsString()
    email: string = '';

    @IsString()
    password: string = '';

    @IsEnum(RolPersonal)
    @IsOptional()
    rol?: RolPersonal;
}