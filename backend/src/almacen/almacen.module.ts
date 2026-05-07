import { Module } from '@nestjs/common';
import { AlmacenService } from './almacen.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlmacenEntity } from 'src/models/amacen/almacen.entity';
import { AlmacenController } from './almacen.controller';

@Module({
  imports: [TypeOrmModule.forFeature([AlmacenEntity])],
  providers: [AlmacenService],
  controllers: [AlmacenController],
})
export class AlmacenModule {}
