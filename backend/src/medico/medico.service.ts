import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MedicoEntity } from 'src/models/medico/medico.entity';
import { Repository } from 'typeorm';
import { MedicoDto } from './dto/medico.dto';

@Injectable()
export class MedicoService {
    constructor(
        @InjectRepository(MedicoEntity)
        private  medicoRepository: Repository<MedicoEntity>,
    ) {}

    async create(dto: MedicoDto) {
        const medico = this.medicoRepository.create(dto);
        return this.medicoRepository.save(medico);
    }
    
    async findAll() {
        const medico = await this.medicoRepository.find({
        });
        return medico;
    }

    async update(id: string, dto: MedicoDto){
        const medico = await this.medicoRepository.findOneBy({id});
        if(!medico){
            return null;
        }
        this.medicoRepository.merge(medico, dto);
        return this.medicoRepository.save(medico);
    }

    async delete(id: string){
        const medico = await this.medicoRepository.findOneBy({id});
        if(!medico){
            return null;
        }
        return this.medicoRepository.remove(medico);
    }
}
