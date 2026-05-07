import { IsString } from "class-validator";

export class EsquemaDto {
    @IsString()
    nombreVacuna: string = '';

    @IsString()
    dosis: string = '';

    @IsString()
    edadeRecomendado: string = '';
}