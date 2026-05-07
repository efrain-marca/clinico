import { Module } from '@nestjs/common';
import { RefistrovacunaService } from './refistrovacuna.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegistroEntity } from 'src/models/registrovacu/registro.entity';
import { RefistrovacunaController } from './refistrovacuna.controller';

@Module({
  imports: [TypeOrmModule.forFeature([RegistroEntity])],
  providers: [RefistrovacunaService],
  controllers: [RefistrovacunaController],
})
export class RefistrovacunaModule {}
