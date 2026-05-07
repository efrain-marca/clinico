import { AlmacenEntity } from "src/models/amacen/almacen.entity";
import { MedicoEntity } from "src/models/medico/medico.entity";
import { CitaEntity } from "src/models/cita/cita.entity";
import { PacienteEntity } from "src/models/paciente/paciente.entity";
import { UserEntity } from "src/models/user/user.entity";
import { EsquemaEntity } from "src/models/esquema/esquema.entity";
import { RegistroEntity } from "src/models/registrovacu/registro.entity";

export const configDB = {
  type: (process.env.DATABASE_TYPE as 'mysql') || 'mysql',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '3306', 10),
  username: process.env.DATABASE_USER || 'root',
  password: process.env.DATABASE_PASSWORD || '123456',
  database: process.env.DATABASE_NAME || 'proyecto_final',
  entities: [UserEntity,AlmacenEntity,CitaEntity,EsquemaEntity,MedicoEntity,PacienteEntity,RegistroEntity], 
  synchronize: true, // en desarrollo permite crear tablas automáticamente
  // false en producción, usar migraciones
};
