import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AlmacenModule } from './almacen/almacen.module';
import { CitaModule } from './cita/cita.module';
import { EsquemaModule } from './esquema/esquema.module';
import { MedicoModule } from './medico/medico.module';
import { PacienteModule } from './paciente/paciente.module';
import { RefistrovacunaModule } from './refistrovacuna/refistrovacuna.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { configDB } from './config/database.config';

@Module({
  imports: [
    TypeOrmModule.forRoot(configDB),
    AuthModule,
    UsersModule,
    AlmacenModule,
    CitaModule,
    EsquemaModule,
    MedicoModule,
    PacienteModule,
    RefistrovacunaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
