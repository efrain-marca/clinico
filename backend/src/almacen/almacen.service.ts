import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AlmacenEntity } from 'src/models/amacen/almacen.entity';
import { Repository } from 'typeorm';
import { AlmacenDto } from './dto/almacen.dto';

@Injectable()
export class AlmacenService {
    constructor(
        @InjectRepository(AlmacenEntity)
        private  almacenRepository: Repository<AlmacenEntity>,
    ) {}

    async create(dto: AlmacenDto)
    {
        const almacen = this.almacenRepository.create(dto);
        return this.almacenRepository.save(almacen);
    }

    async findAll()
    {
        const almacen = await this.almacenRepository.find({
        });
        return almacen;
    }

    async update(id: string, dto: AlmacenDto){
        const almacen = await this.almacenRepository.findOneBy({id});
        if(!almacen){
            return null;
        }
        this.almacenRepository.merge(almacen, dto);
        return this.almacenRepository.save(almacen);
    }

    async delete(id: string){
        const almacen = await this.almacenRepository.findOneBy({id});
        if(!almacen){
            return null;
        }
        return this.almacenRepository.remove(almacen);
    }
}
