import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('almacenes')
export class AlmacenEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ length: 100 })
    nombre: string = '';

    @Column({ type: 'varchar', length: 255 })
    stock: string = '';

    @Column({ type: 'int' })
    lote: number = 0;
    
    @Column({ type: 'date', nullable: true })
    fechaVencimiento?: Date;
}
