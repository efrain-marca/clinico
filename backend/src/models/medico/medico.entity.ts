import { Roles, RolPersonal } from "src/auth/role.enum";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('medicos')
export class MedicoEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ length: 100 })
    nombre: string = '';
    
    @Column({ length: 100, unique: true })  
    apellido: string = '';

    @Column({ length: 100, unique: true })
    especialidad: string = '';

    @Column({ length: 100, unique: true })
    email: string = '';

    @Column({ length: 255 })
    password: string = '';

    @Column({ type: 'varchar', length: 20, default: RolPersonal.MEDICO })
    rol: RolPersonal;
}   