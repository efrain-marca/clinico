import { Module } from '@nestjs/common';
import { PacienteService } from './paciente.service';
import { Type } from 'class-transformer';
import { PacienteEntity } from 'src/models/paciente/paciente.entity';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';
import { PacienteController } from './paciente.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PacienteEntity])],
  providers: [PacienteService],
  controllers: [PacienteController],
})
export class PacienteModule {}
