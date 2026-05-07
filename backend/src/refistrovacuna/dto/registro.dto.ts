import { IsDate, IsDateString, IsOptional, IsString } from "class-validator";

export class RegistroDto {
    @IsString()
    nombrePaciente: string = '';

    @IsString()
    apellidosPaciente: string = '';
    
    @IsDateString()
    @IsOptional()
    fechaNacimiento?: string | Date;

    @IsDateString()
    @IsOptional()
    fechaRegistro?: string | Date;

    @IsDateString()
    @IsOptional()
    proximaCita?: string | Date;

    @IsDateString()
    @IsOptional()
    fechaAtencion?: string | Date;

}