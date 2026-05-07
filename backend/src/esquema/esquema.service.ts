import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EsquemaEntity } from 'src/models/esquema/esquema.entity';
import { Repository } from 'typeorm';
import { EsquemaDto } from './dto/esquema.dto';

@Injectable()
export class EsquemaService {
    constructor(
        @InjectRepository(EsquemaEntity)
        private  esquemaRepository: Repository<EsquemaEntity>,
    ) {}

    async create(dto: EsquemaDto) {
        const esquema = this.esquemaRepository.create(dto);
        return this.esquemaRepository.save(esquema);
    }

    async findAll() {
        const esquema = await this.esquemaRepository.find({
        });
        return esquema;
    }

    async update(id: string, dto: EsquemaDto){
        const esquema = await this.esquemaRepository.findOneBy({id});
        if(!esquema){
            return null;
        }
        this.esquemaRepository.merge(esquema, dto);
        return this.esquemaRepository.save(esquema);
    }

    async delete(id: string){
        const esquema = await this.esquemaRepository.findOneBy({id});
        if(!esquema){
            return null;
        }
        return this.esquemaRepository.remove(esquema);
    }

}
