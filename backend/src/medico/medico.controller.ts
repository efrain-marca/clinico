import { Body, Controller, Delete, Get, Param, Post, Put, Req } from '@nestjs/common';
import { MedicoService } from './medico.service';
import { MedicoDto } from './dto/medico.dto';

@Controller('medico')
export class MedicoController {
    constructor( 
        private readonly medicoService: MedicoService,
    ){}

    @Post()
    async create(@Body() dto: MedicoDto) {
        return this.medicoService.create(dto);
    }

    @Get()
    async findAll() {
        return this.medicoService.findAll();
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() dto: MedicoDto) {
        return this.medicoService.update(id, dto);
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
        return this.medicoService.delete(id);
    }
}
