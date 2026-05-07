import { EstadoCita } from "src/auth/role.enum";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('citas')
export class CitaEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ length: 100 })
    nombrePaciente: string = '';

    @Column()
    fechaCita?: Date;

    @Column({ length: 255 })
    tipoCita: string = '';

    @Column({ type: 'varchar', length: 20, default: EstadoCita.PENDIENTE })
    estadoCita: EstadoCita;


}