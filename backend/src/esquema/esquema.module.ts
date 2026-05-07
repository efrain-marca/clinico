import { Module } from '@nestjs/common';
import { EsquemaService } from './esquema.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EsquemaEntity } from 'src/models/esquema/esquema.entity';
import { EsquemaController } from './esquema.controller';

@Module({
  imports: [TypeOrmModule.forFeature([EsquemaEntity])],
  providers: [EsquemaService],
  controllers: [EsquemaController],
})
export class EsquemaModule {}
