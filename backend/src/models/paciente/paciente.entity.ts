import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('pacientes')
export class PacienteEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ length: 100 })
    nombre: string = '';
    
    @Column({ length: 100 })
    apellidos: string = '';

    @Column()
    fechaNacimiento?: Date;

    @Column({ length: 100, unique: true })
    email: string = '';

    @Column({ length: 255 })
    password: string = '';

}