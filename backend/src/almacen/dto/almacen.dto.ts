import { IsNotEmpty, IsString, IsNumber, IsDateString, IsOptional } from "class-validator";

export class AlmacenDto {
    @IsString()
    @IsNotEmpty()
    nombre: string = '';

    @IsString()
    @IsNotEmpty()
    stock: string = '';

    @IsNumber()
    @IsNotEmpty()
    lote: number = 0;

    @IsDateString()
    @IsOptional()
    fechaVencimiento?: string | Date;
}