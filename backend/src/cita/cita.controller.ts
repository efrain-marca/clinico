import { Body, Controller, Delete, Get, Param, Post, Put, Req } from '@nestjs/common';

import { CitaDto } from './dto/cita.dto';
import { In, Repository } from 'typeorm';
import { CitaEntity } from 'src/models/cita/cita.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CitaService } from './cita.service';

@Controller('cita')
export class CitaController {
    constructor(
        private readonly citaService: CitaService,
    ){}

    @Post()
    async create(@Body() dto: CitaDto) {
        return this.citaService.create(dto);
    }

    @Get()
    async findAll() {
        const cita = await this.citaService.findAll();
        return cita;
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() dto: CitaDto) {
        return this.citaService.update(id, dto);
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
        return this.citaService.delete(id);
    }
}
