import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CitaEntity } from 'src/models/cita/cita.entity';
import { In, Repository } from 'typeorm';
import { CitaDto } from './dto/cita.dto';

@Injectable()
export class CitaService {
    constructor(
        @InjectRepository(CitaEntity)
        private  citaRepository: Repository<CitaEntity>,
    ) {}

    async create(dto: CitaDto) {
        const cita = this.citaRepository.create(dto);
        return this.citaRepository.save(cita);
    }   

    async findAll() {
        const cita = await this.citaRepository.find({
        });
        return cita;
    }

    async update(id: string, dto: CitaDto){
        const cita = await this.citaRepository.findOneBy({id});
        if(!cita){
            return null;
        }
        this.citaRepository.merge(cita, dto);
        return this.citaRepository.save(cita);
    }

    async delete(id: string){
        const cita = await this.citaRepository.findOneBy({id});
        if(!cita){
            return null;
        }
        return this.citaRepository.remove(cita);
    }
}
