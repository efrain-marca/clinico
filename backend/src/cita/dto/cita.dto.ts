import { IsDate, IsDateString, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { EstadoCita } from "src/auth/role.enum";

export class CitaDto {
    @IsString()
    @IsNotEmpty()
    nombrePaciente: string = '';
    
    @IsDateString()
    @IsOptional()
    fechaCita?: string | Date;

    @IsString()
    @IsNotEmpty()
    tipoCita: string = '';

    @IsEnum(EstadoCita)
    @IsOptional()
    estadoCita?: EstadoCita;

}