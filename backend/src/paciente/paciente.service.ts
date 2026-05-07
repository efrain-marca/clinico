import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PacienteEntity } from 'src/models/paciente/paciente.entity';
import { Repository } from 'typeorm';
import { PacienteDto } from './dto/paciente.dto';

@Injectable()
export class PacienteService {
    constructor(
        @InjectRepository(PacienteEntity)
        private  pacienteRepository: Repository<PacienteEntity>,
    ) {}

    async create(dto: PacienteDto){
        const paciente = this.pacienteRepository.create(dto);
        return this.pacienteRepository.save(paciente);
    }

    async findAll(){
        const paciente = await this.pacienteRepository.find({
        });
        return paciente;
    }

    async update(id: string, dto: PacienteDto){
        const paciente = await this.pacienteRepository.findOneBy({id});
        if(!paciente){
            return null;
        }
        this.pacienteRepository.merge(paciente, dto);
        return this.pacienteRepository.save(paciente);
    }

    async delete(id: string){
        const paciente = await this.pacienteRepository.findOneBy({id});
        if(!paciente){
            return null;
        }
        return this.pacienteRepository.remove(paciente);
    }
}
