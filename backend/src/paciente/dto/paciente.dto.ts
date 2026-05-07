import { IsDateString, IsOptional, IsString } from "class-validator";

export class PacienteDto {

    @IsString()
    nombre: string = '';
    
    @IsString()
    apellidos: string = '';

    @IsDateString()
    @IsOptional()
    fechaNacimiento?: string | Date;

    @IsString()
    email: string = '';

    @IsString()
    password: string = '';
}