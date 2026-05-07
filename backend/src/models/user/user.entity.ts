import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Roles } from 'src/auth/role.enum';


@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  name: string = '';

  @Column({ length: 100, unique: true })
  email: string = '';

  @Column({ length: 255 })
  password: string = '';

  @Column({ type: 'varchar', length: 20, default: Roles.User })
  rol: Roles;

} 
