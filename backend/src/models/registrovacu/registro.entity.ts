import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('Registros')
export class RegistroEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ length: 100 })
    nombrePaciente: string = '';

    @Column({ length: 100 })
    apellidosPaciente: string = '';

    @Column()
    fechaNacimiento?: Date;

    @Column()
    fechaRegistro?: Date;

    @Column()
    proximaCita?: Date;

    @Column()
    fechaAtencion?: Date;

    
}