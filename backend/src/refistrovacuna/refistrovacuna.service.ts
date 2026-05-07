import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RegistroEntity } from 'src/models/registrovacu/registro.entity';
import { Repository } from 'typeorm';
import { RegistroDto } from './dto/registro.dto';

@Injectable()
export class RefistrovacunaService {
    constructor(
        @InjectRepository(RegistroEntity)
        private  refistrovacunaRepository: Repository<RegistroEntity>,
    ){}

    async create(dto: RegistroDto){
        const refistrovacuna = this.refistrovacunaRepository.create(dto);
        return this.refistrovacunaRepository.save(refistrovacuna);
    }

    async findAll(){
        const refistrovacuna = await this.refistrovacunaRepository.find({
        });
        return refistrovacuna;
    }

    async update(id: string, dto: RegistroDto){
        const refistrovacuna = await this.refistrovacunaRepository.findOneBy({id});
        if(!refistrovacuna){
            return null;
        }
        this.refistrovacunaRepository.merge(refistrovacuna, dto);
        return this.refistrovacunaRepository.save(refistrovacuna);
    }

    async delete(id: string){
        const refistrovacuna = await this.refistrovacunaRepository.findOneBy({id});
        if(!refistrovacuna){
            return null;
        }
        return this.refistrovacunaRepository.remove(refistrovacuna);
    }
}
