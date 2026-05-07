import { Module } from '@nestjs/common';
import { CitaService } from './cita.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CitaEntity } from 'src/models/cita/cita.entity';
import { CitaController } from './cita.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CitaEntity])],
  providers: [CitaService],
  controllers: [CitaController],
})
export class CitaModule {}
