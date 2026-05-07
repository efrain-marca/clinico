import { Body, Controller, Delete, Get, Param, Post, Put, Req } from '@nestjs/common';
import { PacienteService } from './paciente.service';
import { PacienteDto } from './dto/paciente.dto';

@Controller('paciente')
export class PacienteController {
    constructor(
        private readonly pacienteService: PacienteService,
    ){}

    @Post()
    async create(@Body() dto: PacienteDto) {
        return this.pacienteService.create(dto);
    }

    @Get()
    async findAll() {
        return this.pacienteService.findAll();
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() dto: PacienteDto) {
        return this.pacienteService.update(id, dto);
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
        return this.pacienteService.delete(id);
    }
}
