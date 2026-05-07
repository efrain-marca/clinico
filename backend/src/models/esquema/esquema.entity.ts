import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('esquemasVacunas')
export class EsquemaEntity {
    @PrimaryGeneratedColumn('uuid') 
    id: string;

    @Column({ length: 100 })
    nombreVacuna: string = '';

    @Column({ length: 255 })
    dosis: string = '';

    @Column({ length: 255 })
    edadeRecomendado: string = '';
    
}